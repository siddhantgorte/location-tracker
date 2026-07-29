import kafka from "./kafka.client.js";
import { KAFKA_TOPICS } from "./topics.js";

const admin = kafka.admin();

export const createKafkaTopics = async () => {
  await admin.connect();

  await admin.createTopics({
    waitForLeaders: true,
    topics: [
      {
        topic: KAFKA_TOPICS.LOCATION_UPDATES,
      },
    ],
  });

  await admin.disconnect();

  console.log("✅ Kafka topics created.");
};