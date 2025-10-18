import { createServer } from "node:net"

const IDLE_TIMEOUT = 10000; // 10 seconds

// ====================================================================================
// --- USE CASE 1: Original Simple TCP Server (Listens for data) ---
// To use this, comment out the "USE CASE 2" block below and uncomment this one.
// ====================================================================================
/*
const server = createServer((socket) => {
    console.log(`A TCP connection has been opened from: ${socket.remoteAddress}`);

    socket.setTimeout(IDLE_TIMEOUT);

    socket.on("data", data => {
        console.log(`Received data: ${data.toString()}`);
        socket.setTimeout(IDLE_TIMEOUT);
    });

    socket.on('timeout', () => {
        console.log('Socket timed out due to inactivity. Closing connection.');
        socket.end();
    });

    socket.on('end', () => {
        console.log('TCP connection closed.');
    });

    socket.on('error', (err) => {
        console.error(`Socket error: ${err.message}`);
    });
});
*/

// ====================================================================================
// --- USE CASE 2: Packet Loss Simulation Server (Sends data with random drops) ---
// This is the active code. To use the original server, comment this block out.
// ====================================================================================
const server = createServer((socket) => {
    console.log(`A TCP connection has been opened from: ${socket.remoteAddress}`);
    socket.setTimeout(IDLE_TIMEOUT);

    let sequenceNumber = 0;
    const interval = setInterval(() => {
        // Simulate a 30% chance of packet loss
        if (Math.random() > 0.3) {
            const message = `Packet ${sequenceNumber}`;
            console.log(`Sending: ${message}`);
            socket.write(message);
        } else {
            console.log(`--- Dropping Packet ${sequenceNumber} ---`);
        }
        sequenceNumber++;
    }, 1000); // Send a packet every second

    socket.on("data", data => {
        console.log(`Received data: ${data.toString()}`);
        socket.setTimeout(IDLE_TIMEOUT);
    });

    socket.on('timeout', () => {
        console.log('Socket timed out due to inactivity. Closing connection.');
        socket.end();
    });

    socket.on('end', () => {
        console.log('TCP connection closed.');
        clearInterval(interval); // Stop sending packets when the client disconnects
    });

    socket.on('error', (err) => {
        console.error(`Socket error: ${err.message}`);
    });
});


server.listen(9000, () => {
    console.log('Server listening on port 9000');
});
