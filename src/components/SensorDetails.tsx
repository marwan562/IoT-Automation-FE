import React, { useState } from "react";
import { useUIStore } from "../store/uiStore";

interface SensorDetailsProps {
  sensorId: string;
  sensorName: string;
  sensorType: string;
  currentStatus: string;
}

const SensorDetails: React.FC<SensorDetailsProps> = ({
  sensorId,
  sensorName,
  sensorType,
  currentStatus,
}) => {
  const [isFriendlyMode, setIsFriendlyMode] = useState(true);
  const [mqttConfig, setMqttConfig] = useState({
    brokerUrl: "",
    port: 1883,
    username: "",
    password: "",
    topic: "",
    qos: 0,
    retain: false,
    useTLS: false,
  });
  const [gatewayConfig, setGatewayConfig] = useState({
    protocol: "MQTT",
    serverType: "local",
    serverAddress: "",
    port: 1883,
    security: "none",
  });

  const handleMqttConfigChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      setMqttConfig((prev) => ({
        ...prev,
        [name]: (e.target as HTMLInputElement).checked,
      }));
    } else {
      setMqttConfig((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleGatewayConfigChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setGatewayConfig((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">{sensorName}</h2>
        <div className="flex space-x-2">
          <button
            onClick={() => setIsFriendlyMode(true)}
            className={`px-4 py-2 rounded-l-md ${
              isFriendlyMode
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            Friendly
          </button>
          <button
            onClick={() => setIsFriendlyMode(false)}
            className={`px-4 py-2 rounded-r-md ${
              !isFriendlyMode
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            Advanced
          </button>
        </div>
      </div>

      {isFriendlyMode ? (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Sensor ID
              </label>
              <p className="mt-1 text-gray-900">{sensorId}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Type
              </label>
              <p className="mt-1 text-gray-900">{sensorType}</p>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Status
            </label>
            <div className="mt-1 flex items-center">
              <div
                className={`h-3 w-3 rounded-full mr-2 ${
                  currentStatus === "active" ? "bg-green-500" : "bg-red-500"
                }`}
              />
              <span className="text-gray-900 capitalize">{currentStatus}</span>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-lg font-medium text-gray-900 mb-3">
              Quick Actions
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                Calibrate Sensor
              </button>
              <button className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">
                Test Connection
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="border-b pb-4">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              MQTT Configuration
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Broker URL
                </label>
                <input
                  type="text"
                  name="brokerUrl"
                  value={mqttConfig.brokerUrl}
                  onChange={handleMqttConfigChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Port
                </label>
                <input
                  type="number"
                  name="port"
                  value={mqttConfig.port}
                  onChange={handleMqttConfigChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Username
                </label>
                <input
                  type="text"
                  name="username"
                  value={mqttConfig.username}
                  onChange={handleMqttConfigChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  value={mqttConfig.password}
                  onChange={handleMqttConfigChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Topic
                </label>
                <input
                  type="text"
                  name="topic"
                  value={mqttConfig.topic}
                  onChange={handleMqttConfigChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  QoS Level
                </label>
                <select
                  name="qos"
                  value={mqttConfig.qos}
                  onChange={handleMqttConfigChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                >
                  <option value={0}>0 - At most once</option>
                  <option value={1}>1 - At least once</option>
                  <option value={2}>2 - Exactly once</option>
                </select>
              </div>
              <div className="col-span-2">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="retain"
                    checked={mqttConfig.retain}
                    onChange={handleMqttConfigChange}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-700">
                    Retain Messages
                  </span>
                </label>
              </div>
              <div className="col-span-2">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="useTLS"
                    checked={mqttConfig.useTLS}
                    onChange={handleMqttConfigChange}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-700">
                    Use TLS/SSL
                  </span>
                </label>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              Gateway Configuration
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Protocol
                </label>
                <select
                  name="protocol"
                  value={gatewayConfig.protocol}
                  onChange={handleGatewayConfigChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                >
                  <option value="MQTT">MQTT</option>
                  <option value="HTTP">HTTP</option>
                  <option value="CoAP">CoAP</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Server Type
                </label>
                <select
                  name="serverType"
                  value={gatewayConfig.serverType}
                  onChange={handleGatewayConfigChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                >
                  <option value="local">Local Server</option>
                  <option value="cloud">Cloud Server</option>
                  <option value="custom">Custom Server</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Server Address
                </label>
                <input
                  type="text"
                  name="serverAddress"
                  value={gatewayConfig.serverAddress}
                  onChange={handleGatewayConfigChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Port
                </label>
                <input
                  type="number"
                  name="port"
                  value={gatewayConfig.port}
                  onChange={handleGatewayConfigChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Security
                </label>
                <select
                  name="security"
                  value={gatewayConfig.security}
                  onChange={handleGatewayConfigChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                >
                  <option value="none">None</option>
                  <option value="tls">TLS/SSL</option>
                  <option value="psk">Pre-shared Key</option>
                  <option value="certificate">Certificate</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-4">
            <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300">
              Test Connection
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
              Save Configuration
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SensorDetails;
