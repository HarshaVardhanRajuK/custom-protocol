import { createServer } from "node:net"

const IDLE_TIMEOUT = 10000; // 30 seconds

const server = createServer((socket) => {
    console.log(`A TCP connection has been opened from: ${socket.remoteAddress}`);

    // Set a timeout for the socket. 
    // If no data is received for IDLE_TIMEOUT milliseconds, a 'timeout' event is emitted.
    socket.setTimeout(IDLE_TIMEOUT);

    // This event is triggered whenever data is received from the client.
    // We can reset the idle timer here if we want the timeout to be based on inactivity.
    socket.on("data", data => {
        console.log(`Received data: ${data.toString()}`);
        // Every time we receive data, we reset the timeout counter.
        // This means the connection will only close if it's idle for 30 seconds.
        socket.setTimeout(IDLE_TIMEOUT);
    });

    // Listen for the 'timeout' event.
    // This event fires when the socket has been idle for the specified duration.
    socket.on('timeout', () => {
        console.log('Socket timed out due to inactivity. Closing connection.');
        // Explicitly close the connection.
        socket.end();
    });

    // Handle the connection closing.
    socket.on('end', () => {
        console.log('TCP connection closed.');
    });

    // Handle any errors that occur on the socket.
    socket.on('error', (err) => {
        console.error(`Socket error: ${err.message}`);
    });
});

server.listen(9000, () => {
    console.log('Server listening on port 9000');
});
