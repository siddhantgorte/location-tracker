import { Kafka } from "kafkajs";

const kafka = new Kafka({
  clientId: "tracksphere-server",
  brokers: ["localhost:9092"],
});

export default kafka;