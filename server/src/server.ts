import http from "http";

import app from "./app.js";
import env from "./common/config/env.js";
import connectDatabase from "./common/config/database.js";
import { initializeSocket } from "./modules/socket/socket.server.js";
import { createKafkaTopics } from "./modules/kafka/kafka.admin.js";
import { connectProducer } from "./modules/kafka/kafka.producer.js";
import { startSocketConsumer } from "./modules/kafka/consumers/socket.consumer.js";
import { startDatabaseConsumer } from "./modules/kafka/consumers/database.consumer.js";

const startServer = async (): Promise<void> => {
  try {
    // Connect to MongoDB
    await connectDatabase();

    await createKafkaTopics();
    await connectProducer();

    // Create HTTP Server
    const httpServer = http.createServer(app);
    
    initializeSocket(httpServer);

    await startSocketConsumer();
    await startDatabaseConsumer();

    // Start Server
    httpServer.listen(env.PORT, () => {
      console.log(
        `🚀 Server running in ${env.NODE_ENV} mode on http://localhost:${env.PORT}`
      );
    });
  } catch (error) {
    console.error("❌ Failed to start server.");
    console.error(error);
    process.exit(1);
  }
};

startServer();
