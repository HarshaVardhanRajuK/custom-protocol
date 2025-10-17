# Custom TCP Protocol with Idle Timeout and Client Retry

This project is a simple client-server application built with Node.js to demonstrate a custom TCP-based communication protocol. It explores fundamental concepts of network programming, including handling connections, implementing server-side idle timeouts, and building a resilient client with an automatic reconnection mechanism.

## Features

*   **TCP Server:** A simple server that listens for client connections on port 9000.
*   **Idle Timeout:** The server will automatically disconnect a client if the connection is idle for 30 seconds.
*   **Resilient Client:** The client sends a message upon connection and includes a retry mechanism. If the connection is lost, it will attempt to reconnect every 3 seconds, for a maximum of 5 retries.

## How to Run

You will need two separate terminal windows to run the server and the client.

### 1. Start the Server

In the first terminal, run the following command:

```bash
node server.js
```
The server will start and log the message: `Server listening on port 9000`.

### 2. Run the Client

In the second terminal, run the following command:

```bash
node client.js
```
The client will connect to the server, send a message, and keep the connection open.

### 3. Observe the Timeout and Retry

*   After the client connects, wait for 30 seconds.
*   The server will detect the inactivity and close the connection. You will see a "Socket timed out" message in the server's terminal.
*   The client's terminal will show that the connection was closed and that it is attempting to reconnect.
*   After a 3-second delay, the client will automatically reconnect to the server, demonstrating the retry logic.

## Further Research: gRPC for Microservices

This project is a hands-on exploration of the challenges in designing communication protocols, such as connection management and resilience. In modern microservices architectures, these problems are often solved by using frameworks like gRPC, which is built on HTTP/2 and uses Protocol Buffers for high-performance, efficient communication.

For a deeper dive into practical API design and the use of Protocol Buffers in a real-world scenario, this article from the Netflix Technology Blog is an excellent resource:

[Practical API Design at Netflix, Part 1: Using Protobuf FieldMask](https://netflixtechblog.com/practical-api-design-at-netflix-part-1-using-protobuf-fieldmask-35cfdc606518)
