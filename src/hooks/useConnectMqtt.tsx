import mqtt from "mqtt";
import { useEffect, useRef } from "react";

const useConnectMqtt = (
  topic: string,
  callback: (message: string) => void,
  dependency: string[] = []
) => {
  const clientRef = useRef<mqtt.MqttClient | null>(null);

  // Environment variables for MQTT connection
  const wsUrl = import.meta.env.VITE_MQTT_WS_URL;
  const username = import.meta.env.VITE_MQTT_USERNAME;
  const password = import.meta.env.VITE_MQTT_PASSWORD;

  useEffect(() => {
    if (!clientRef.current) {
      clientRef.current = mqtt.connect(wsUrl, {
        username,
        password,
        keepalive: 60,
      });

      console.log("Connecting to MQTT broker...");

      clientRef.current.on("connect", () => {
        if (topic) {
          console.log("topic", topic);
          console.log(
            `Connected to MQTT broker, subscribing to topic: ${topic}`
          );
          clientRef.current?.subscribe(topic, (err) => {
            if (err) {
              console.error(`Failed to subscribe to topic: ${topic}`, err);
            }
          });
        }
      });

      clientRef.current.on("message", (topic, message) => {
        console.log("Received message from topic:", topic);
        callback(message.toString());
      });

      clientRef.current.on("error", (err) => {
        console.error("MQTT Error:", err);
      });

      clientRef.current.on("disconnect", () => {
        console.warn("Disconnected from MQTT broker");
      });
    }

    return () => {
      if (clientRef.current) {
        console.log("Disconnecting from MQTT broker...");
        clientRef.current.end();
        clientRef.current = null;
      }
    };
  }, dependency);
};

export default useConnectMqtt;
