const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

app.use(cors());

const io = new Server(server, {
  cors: {
    origin: "http://localhost:3001",
  },
});

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("message", (message) => {
  console.log("Message received:", message);

  io.emit("message", {
    sender: "user",
    text: message,
  });

  let reply = "Sorry, I don't understand that yet.";

  if (message.toLowerCase() === "hi" || message.toLowerCase() === "hello") {
    reply = "Hi! 👋 How can I help you?";
  } else if (message.toLowerCase() === "how are you") {
    reply = "I'm doing great! 😊";
  } else if (message.toLowerCase() === "bye") {
    reply = "Goodbye! 👋";
  }

  setTimeout(() => {
    io.emit("message", {
      sender: "bot",
      text: reply,
    });
  }, 500);
});

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

server.listen(5001, () => {
  console.log("Socket server running on port 5001");
});