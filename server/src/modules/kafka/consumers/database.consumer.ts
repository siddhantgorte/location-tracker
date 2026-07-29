import kafka from "../kafka.client.js";
import { KAFKA_TOPICS } from "../topics.js";
import {
  saveLocation,
  updateCurrentLocation,
} from "../../location/location.service.js";

const consumer = kafka.consumer({
  groupId: "database-consumer-group",
});

export const startDatabaseConsumer = async (): Promise<void> => {
  await consumer.connect();

  await consumer.subscribe({
    topic: KAFKA_TOPICS.LOCATION_UPDATES,
    fromBeginning: true,
  });

  await consumer.run({
  eachMessage: async ({ message }) => {
    console.log("📨 Database consumer received message");

    if (!message.value) return;

    const location = JSON.parse(message.value.toString());

    console.log("Database Consumer:", location);

    await saveLocation(location);
    console.log("✅ History saved");

    await updateCurrentLocation(location);
    console.log("✅ Current location updated");
  },
});

console.log("✅ Database consumer started.");

};