// backend/socket/socket.js

function initSocket(io) {
  console.log("Socket.io initialized");

  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    // जब user join करे
    socket.on("join", (userId) => {
      socket.join(userId);
      console.log(`User ${userId} joined room`);
    });

    // जब message send हो
    socket.on("sendMessage", (data) => {
      io.to(data.receiver).emit("receiveMessage", data);
      console.log("Message sent:", data);
    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });
  });
}

// Correct default export
module.exports = initSocket;
