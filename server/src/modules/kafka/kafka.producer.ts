import { Producer } from "kafkajs";

import kafka from "./kafka.client.js";

const producer: Producer = kafka.producer();

let isConnected = false;

export const connectProducer = async (): Promise<void> => {
  if (isConnected) return;

  await producer.connect();
  isConnected = true;

  console.log("✅ Kafka Producer connected.");
};

export const publishMessage = async (
  topic: string,
  message: unknown
): Promise<void> => {
  if (!isConnected) {
    await connectProducer();
  }

  await producer.send({
    topic,
    messages: [
      {
        value: JSON.stringify(message),
      },
    ],
  });
};