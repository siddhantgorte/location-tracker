import {kafkaClient} from './kafka-client.js'

async function main() {
    const admin = kafkaClient.admin()
    console.log('Connecting to Kafka Admin...')
    await admin.connect()
    console.log('Connected to Kafka Admin!')

    await admin.createTopics({
        topics: [
            {topic: 'location-updates',
                numPartitions: 2,
                replicationFactor: 1,
            }
        ]
    })

    await admin.disconnect()
}