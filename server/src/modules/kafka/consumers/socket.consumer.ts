import kafka from "../kafka.client.js";
import { KAFKA_TOPICS } from "../topics.js";
import { getIO } from "../../socket/socket.server.js";

const consumer = kafka.consumer({
  groupId: "socket-consumer-group",
});

export const startSocketConsumer = async (): Promise<void> => {
  await consumer.connect();

  await consumer.subscribe({
    topic: KAFKA_TOPICS.LOCATION_UPDATES,
    fromBeginning: false,
  });

  await consumer.run({
    eachMessage: async ({ message }) => {
      if (!message.value) return;

      const location = JSON.parse(message.value.toString());
console.log("📡 Broadcasting:", location);

      getIO().emit("location:broadcast", location);
    },
  });

  console.log("✅ Socket consumer started.");
};  