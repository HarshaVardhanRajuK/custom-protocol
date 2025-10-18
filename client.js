import { createConnection } from "node:net";

const connectionOptions = {
    host: "localhost",
    port: 9000
};

let retryTimeout = 1000; // 1 second
let retryCount = 0;
const maxRetries = 3;

// ====================================================================================
// --- USE CASE 1: Original Simple TCP Client (Sends one message) ---
// To use this, comment out the "USE CASE 2" block below and uncomment this one.
// ====================================================================================
/*
function connectWithRetry() {
    if (retryCount >= maxRetries) {
        console.log('Max retries reached. Could not connect to the server.');
        return;
    }

    const client = createConnection(connectionOptions);

    client.on('connect', () => {
        console.log('Connected to the server.');
        retryCount = 0;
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
*/

// ====================================================================================
// --- USE CASE 2: Packet Loss Simulation Client (Receives and validates data) ---
// This is the active code. To use the original client, comment this block out.
// ====================================================================================
function connectWithRetry() {
    if (retryCount >= maxRetries) {
        console.log('Max retries reached. Could not connect to the server.');
        return;
    }

    const client = createConnection(connectionOptions);

    let expectedSequenceNumber = 0;
    let receivedPackets = [];

    client.on('connect', () => {
        console.log('Connected to the server.');
        retryCount = 0;
        expectedSequenceNumber = 0;
        receivedPackets = [];
    });

    client.on('data', (data) => {
        const message = data.toString();
        console.log('Received:', message);
        receivedPackets.push(message);

        const match = message.match(/Packet (\d+)/);
        if (match) {
            const receivedSequence = parseInt(match[1], 10);
            if (receivedSequence !== expectedSequenceNumber) {
                console.error(`--- DATA LOSS DETECTED! Expected Packet ${expectedSequenceNumber}, but received ${receivedSequence}. ---`);
            }
            expectedSequenceNumber = receivedSequence + 1;
        }
    });

    client.on('end', () => {
        console.log('Disconnected from the server.');
        console.log('\n--- FINAL RECEIVED DATA ---');
        console.log(receivedPackets);
        console.log('---------------------------\n');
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
