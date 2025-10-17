import { createConnection } from "node:net";

const connectionOptions = {
    host: "localhost",
    port: 9000
};

let retryTimeout = 1000; // 3 seconds
let retryCount = 0;
const maxRetries = 3;

function connectWithRetry() {
    if (retryCount >= maxRetries) {
        console.log('Max retries reached. Could not connect to the server.');
        return;
    }

    const client = createConnection(connectionOptions);

    client.on('connect', () => {
        console.log('Connected to the server.');
        retryCount = 0; // Reset retry count on successful connection
        const message = "Hello from the client!";
        console.log('Sending message:', message);
        client.write(Buffer.from(message));
    });

    client.on('data', (data) => {
        console.log('Received from server:', data.toString());
    });

    client.on('end', () => {
        console.log('Disconnected from the server.');
    });

    client.on('error', (err) => {
        console.error(`Connection error: ${err.message}`);
    });

    client.on('close', () => {
        console.log('Connection closed. Attempting to reconnect...');
        retryCount++;
        setTimeout(connectWithRetry, retryTimeout);
    });
}

connectWithRetry();
