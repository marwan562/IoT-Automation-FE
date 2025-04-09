import { NodeProps } from "@xyflow/react";
import { AppNode, SensorsDeviceNode } from "../../nodes/types";
import { RefObject, useRef, useState } from "react";
import { Tag, Wifi, Server, Activity } from "lucide-react";
import useConnectMqtt from "../../hooks/useConnectMqtt";

type QoS = 0 | 1 | 2;

type TProps = {
  data: Partial<AppNode> & NodeProps<SensorsDeviceNode>["data"];
  handleUpdate: (data: Partial<AppNode>) => void;
};

interface MQTTConfig {
  brokerUrl: string;
  port: number;
  username: string;
  password: string;
  topic: string;
  qos: number;
  retain: boolean;
  useTLS: boolean;
}

interface GatewayConfig {
  protocol: string;
  serverType: string;
  serverAddress: string;
  port: number;
  security: string;
}

const SensorDetails = (props: TProps) => {
  const { handleUpdate, data } = props;
  const [isFriendlyMode, setIsFriendlyMode] = useState(true);
  const [currentValue, setCurrentValue] = useState<string | number>(data.value || '');
  const inputRef = useRef<HTMLInputElement>(null);
  const inputTopicRef = useRef<HTMLInputElement>(null);
  const [mqttConfig, setMqttConfig] = useState<MQTTConfig>({
    brokerUrl: data.brokerUrl as string || 'ws://localhost:1883',
    port: data.port as number || 1883,
    username: data.username as string || '',
    password: data.password as string || '',
    topic: data.topic as string || '',
    qos: data.qos as number || 0,
    retain: data.retain as boolean || false,
    useTLS: data.useTLS as boolean || false,
  });
  const [gatewayConfig, setGatewayConfig] = useState<GatewayConfig>({
    protocol: data.protocol as string || 'MQTT',
    serverType: data.serverType as string || 'local',
    serverAddress: data.serverAddress as string || '',
    port: data.port as number || 1883,
    security: data.security as string || 'none',
  });

  // Use the MQTT hook with advanced configuration
  useConnectMqtt(
    mqttConfig.topic,
    (message) => {
      setCurrentValue(message);
    },
    {
      brokerUrl: mqttConfig.brokerUrl,
      port: mqttConfig.port,
      protocol: mqttConfig.useTLS ? 'wss' : 'ws',
      username: mqttConfig.username,
      password: mqttConfig.password,
      keepalive: 60,
      reconnectPeriod: 1000,
      connectTimeout: 30 * 1000,
      clean: true,
      will: {
        topic: `${mqttConfig.topic}/status`,
        payload: 'offline',
        qos: mqttConfig.qos as QoS,
        retain: mqttConfig.retain
      }
    },
    [
      mqttConfig.topic,
      mqttConfig.brokerUrl,
      mqttConfig.port.toString(),
      mqttConfig.username,
      mqttConfig.password,
      mqttConfig.useTLS.toString(),
      mqttConfig.qos.toString(),
      mqttConfig.retain.toString()
    ]
  );

  const updateData = (
    key: string,
    ref: RefObject<HTMLInputElement | null>
  ): Partial<AppNode> => {
    return Object.assign(props.data, { [key]: ref.current?.value });
  };

  const handleMqttConfigChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const newValue = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    setMqttConfig(prev => ({ ...prev, [name]: newValue }));
    handleUpdate({ ...data, [name]: newValue });
  };

  const handleGatewayConfigChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setGatewayConfig(prev => ({ ...prev, [name]: value }));
    handleUpdate({ ...data, [name]: value });
  };

  return (
    <div className="space-y-6">
      {/* Mode Toggle */}
      <div className="flex justify-end">
        <div className="inline-flex rounded-md shadow-sm">
          <button
            onClick={() => setIsFriendlyMode(true)}
            className={`px-4 py-2 text-sm font-medium rounded-l-md ${
              isFriendlyMode
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Friendly
          </button>
          <button
            onClick={() => setIsFriendlyMode(false)}
            className={`px-4 py-2 text-sm font-medium rounded-r-md ${
              !isFriendlyMode
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Advanced
          </button>
        </div>
      </div>

      {isFriendlyMode ? (
        <div className="space-y-6">
          {/* Label Section */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-gray-600">
              <Tag className="w-4 h-4" />
              <label className="text-sm font-medium">Label</label>
            </div>
            <input
              ref={inputRef}
              className="w-full px-3 py-2 rounded-lg border border-gray-300
                        focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                        transition-all duration-200
                        placeholder:text-gray-400"
              placeholder="Enter sensor label"
              defaultValue={data.label}
              onBlur={() => handleUpdate(updateData("label", inputRef))}
            />
          </div>

          {/* Current Value Section */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-gray-600">
              <Activity className="w-4 h-4" />
              <label className="text-sm font-medium">Current Value</label>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Value:</span>
                <span className="text-lg font-medium text-blue-600">{currentValue}</span>
              </div>
            </div>
          </div>

          {/* Topic Section */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-gray-600">
              <Wifi className="w-4 h-4" />
              <label className="text-sm font-medium">MQTT Topic</label>
            </div>
            <input
              ref={inputTopicRef}
              className="w-full px-3 py-2 rounded-lg border border-gray-300
                        focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                        transition-all duration-200 font-mono text-sm
                        placeholder:text-gray-400"
              placeholder="Enter MQTT topic"
              defaultValue={data.topic}
              onBlur={() => handleUpdate(updateData("topic", inputTopicRef))}
            />
            <p className="text-xs text-gray-500 ml-1">
              Topic used to receive sensor data
            </p>
          </div>

          {/* Quick Actions */}
          <div className="pt-4 border-t border-gray-200">
            <h3 className="text-sm font-medium text-gray-700 mb-3">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-3">
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm">
                Calibrate Sensor
              </button>
              <button className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 text-sm">
                Test Connection
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* MQTT Configuration */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-gray-600">
              <Wifi className="w-4 h-4" />
              <h3 className="text-sm font-medium">MQTT Configuration</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Broker URL</label>
                <input
                  type="text"
                  name="brokerUrl"
                  value={mqttConfig.brokerUrl}
                  onChange={handleMqttConfigChange}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300
                            focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                            transition-all duration-200 text-sm"
                  placeholder="mqtt://broker.example.com"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Port</label>
                <input
                  type="number"
                  name="port"
                  value={mqttConfig.port}
                  onChange={handleMqttConfigChange}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300
                            focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                            transition-all duration-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Username</label>
                <input
                  type="text"
                  name="username"
                  value={mqttConfig.username}
                  onChange={handleMqttConfigChange}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300
                            focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                            transition-all duration-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Password</label>
                <input
                  type="password"
                  name="password"
                  value={mqttConfig.password}
                  onChange={handleMqttConfigChange}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300
                            focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                            transition-all duration-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">QoS Level</label>
                <select
                  name="qos"
                  value={mqttConfig.qos}
                  onChange={handleMqttConfigChange}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300
                            focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                            transition-all duration-200 text-sm"
                >
                  <option value={0}>0 - At most once</option>
                  <option value={1}>1 - At least once</option>
                  <option value={2}>2 - Exactly once</option>
                </select>
              </div>
              <div className="col-span-2 flex items-center gap-4">
                <label className="flex items-center gap-2 text-sm text-gray-600">
                  <input
                    type="checkbox"
                    name="retain"
                    checked={mqttConfig.retain}
                    onChange={handleMqttConfigChange}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  Retain Messages
                </label>
                <label className="flex items-center gap-2 text-sm text-gray-600">
                  <input
                    type="checkbox"
                    name="useTLS"
                    checked={mqttConfig.useTLS}
                    onChange={handleMqttConfigChange}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  Use TLS/SSL
                </label>
              </div>
            </div>
          </div>

          {/* Gateway Configuration */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-gray-600">
              <Server className="w-4 h-4" />
              <h3 className="text-sm font-medium">Gateway Configuration</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Protocol</label>
                <select
                  name="protocol"
                  value={gatewayConfig.protocol}
                  onChange={handleGatewayConfigChange}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300
                            focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                            transition-all duration-200 text-sm"
                >
                  <option value="MQTT">MQTT</option>
                  <option value="HTTP">HTTP</option>
                  <option value="CoAP">CoAP</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Server Type</label>
                <select
                  name="serverType"
                  value={gatewayConfig.serverType}
                  onChange={handleGatewayConfigChange}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300
                            focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                            transition-all duration-200 text-sm"
                >
                  <option value="local">Local Server</option>
                  <option value="cloud">Cloud Server</option>
                  <option value="custom">Custom Server</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Server Address</label>
                <input
                  type="text"
                  name="serverAddress"
                  value={gatewayConfig.serverAddress}
                  onChange={handleGatewayConfigChange}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300
                            focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                            transition-all duration-200 text-sm"
                  placeholder="Enter server address"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Security</label>
                <select
                  name="security"
                  value={gatewayConfig.security}
                  onChange={handleGatewayConfigChange}
                  className="w-full px-3 py-2 rounded-lg border border-gray-300
                            focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                            transition-all duration-200 text-sm"
                >
                  <option value="none">None</option>
                  <option value="tls">TLS/SSL</option>
                  <option value="psk">Pre-shared Key</option>
                  <option value="certificate">Certificate</option>
                </select>
              </div>
            </div>
          </div>

          {/* Advanced Actions */}
          <div className="pt-4 border-t border-gray-200">
            <div className="flex justify-end gap-3">
              <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 text-sm">
                Test Connection
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm">
                Save Configuration
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Help Text */}
      <div className="pt-2 border-t border-gray-200">
        <p className="text-xs text-gray-500">
          Changes are automatically saved when you click outside the input fields
        </p>
      </div>
    </div>
  );
};

export default SensorDetails;
