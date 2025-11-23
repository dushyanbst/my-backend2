// const express = require("express");
// const cors = require("cors"); //cross origin resource sharing
// const colors = require("colors");
// const morgan = require("morgan");
// const dotenv = require("dotenv");
// const connectDB = require("./config/db");
// const authRoutes = require("./routes/authRoutes");
// const notesRoutes = require("./routes/notesRoutes");
// const connectionRequestRoutes = require("./routes/connectionRequestRoutes");
// const adminRoute = require("./routes/adminRoute");
// const { scheduleCleanupJob } = require("./scheduledJobs/cleanupJob");
// const authMiddleware = require("./middlewares/authMiddleware");
// const adminMiddleware = require("./middlewares/adminMiddleware");
// const postRoutes = require("./routes/postRoutes");
// const profileRoute = require("./routes/profileRoute");
// const usageRoute = require("./routes/usageRoute");
// // Load environment variables
// dotenv.config();

// // Initialize the Express app
// const app = express();

// // Middleware to parse JSON and handle CORS
// app.use(express.json());
// // app.use(
// //   cors({
// //     origin: "https://cl-campus-link.vercel.app",
// //     methods: "GET, POST, PUT, DELETE, PATCH",
// //     credentials: true,
// //   })
// // );

// app.use(cors());
// app.use(morgan("dev")); // Logging middleware for development
// // Connect to MongoDB
// connectDB();

// //scheduledJobs
// scheduleCleanupJob();
// //admin middleware is adminMiddleware
// // Use Routes
// app.use("/api/auth", authRoutes);
// app.use("/api/notes", authMiddleware, notesRoutes);
// app.use("/api/connections", authMiddleware, connectionRequestRoutes);
// app.use("/api/admin", adminRoute);
// app.use("/api/post", authMiddleware, postRoutes);
// app.use("/api/profile", authMiddleware, profileRoute);
// app.use("/api/usage/", authMiddleware, usageRoute);
// // Default Route
// app.get("/", (req, res) => {
//   res.send("API is running...");
// });

// // Set the server to listen on a port
// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(
//     `Node Server Running in ${process.env.DEV_MODE} Mode on port ${process.env.PORT}...`
//       .bgGreen.black
//   );
// });

// const express = require("express");
// const cors = require("cors");
// const colors = require("colors");
// const morgan = require("morgan");
// const dotenv = require("dotenv");
// const connectDB = require("./config/db");
// const authRoutes = require("./routes/authRoutes");
// const notesRoutes = require("./routes/notesRoutes");
// const connectionRequestRoutes = require("./routes/connectionRequestRoutes");
// const adminRoute = require("./routes/adminRoute");
// const postRoutes = require("./routes/postRoutes");
// const profileRoute = require("./routes/profileRoute");
// const usageRoute = require("./routes/usageRoute");
// const authMiddleware = require("./middlewares/authMiddleware");
// const { scheduleCleanupJob } = require("./scheduledJobs/cleanupJob");
// const socketServer = require("./socket/socket"); // <-- ADD THIS

// const http = require("http");
// const { Server } = require("socket.io");

// // Load environment variables
// dotenv.config();

// // Initialize the Express app
// const app = express();

// // Middlewares
// app.use(express.json());
// app.use(cors());
// app.use(morgan("dev"));

// // Connect to DB
// connectDB();
// scheduleCleanupJob();

// // ROUTES
// app.use("/api/auth", authRoutes);
// app.use("/api/notes", authMiddleware, notesRoutes);
// app.use("/api/connections", authMiddleware, connectionRequestRoutes);
// app.use("/api/admin", adminRoute);
// app.use("/api/post", authMiddleware, postRoutes);
// app.use("/api/profile", authMiddleware, profileRoute);
// app.use("/api/usage/", authMiddleware, usageRoute);
// const initSocket = require("./socket/socket");
// // Default Route
// app.get("/", (req, res) => {
//   res.send("API is running...");
// });

// // ---------------------------
// // SOCKET.IO SERVER SETUP
// // ---------------------------
// // const server = http.createServer(app);

// // const io = new Server(server, {
// //   cors: {
// //     origin: "*",
// //   },
// // });

// // //socketServer(io); // <---- Important
// // initSocket(server);
// // console.log("Socket.io server initialized");

// //const { Server } = require("socket.io");
// //const initSocket = require("./socket/socket"); // <-- correct import

// // Create HTTP server
// const server = http.createServer(app);

// // Initialize Socket.io
// const io = new Server(server, {
//   cors: {
//     origin: "*",
//     methods: ["GET", "POST"],
//   },
// });

// // Pass io instance to socket handler
// initSocket(io); // <-- THIS FIXES THE ERROR
// console.log("Socket.io server initialized");
// // ------------------------------

// const PORT = process.env.PORT || 5000;
// server.listen(PORT, () => {
//   console.log(
//     `Node Server Running in ${process.env.DEV_MODE} Mode on port ${PORT}...`
//       .bgGreen.black
//   );
// });
// // server.js
// const express = require("express");
// const cors = require("cors");
// const colors = require("colors");
// const morgan = require("morgan");
// const dotenv = require("dotenv");
// const http = require("http");
// const { Server } = require("socket.io");

// // Import database and routes
// const connectDB = require("./config/db");
// const authRoutes = require("./routes/authRoutes");
// const notesRoutes = require("./routes/notesRoutes");
// const connectionRequestRoutes = require("./routes/connectionRequestRoutes");
// const adminRoute = require("./routes/adminRoute");
// const postRoutes = require("./routes/postRoutes");
// const profileRoute = require("./routes/profileRoute");
// const usageRoute = require("./routes/usageRoute");
// const authMiddleware = require("./middlewares/authMiddleware");
// const { scheduleCleanupJob } = require("./scheduledJobs/cleanupJob");

// // Socket handler
// const initSocket = require("./socket/socket"); // Ensure this file exports a function
// console.log("Socket module imported");
// // Load environment variables
// dotenv.config();

// // Initialize Express app
// const app = express();

// // Middlewares
// app.use(express.json());
// app.use(cors());
// app.use(morgan("dev"));

// // Connect to MongoDB
// connectDB();

// // Schedule cleanup jobs
// scheduleCleanupJob();

// // ROUTES
// app.use("/api/auth", authRoutes);
// app.use("/api/notes", authMiddleware, notesRoutes);
// app.use("/api/connections", authMiddleware, connectionRequestRoutes);
// app.use("/api/admin", adminRoute);
// app.use("/api/post", authMiddleware, postRoutes);
// app.use("/api/profile", authMiddleware, profileRoute);
// app.use("/api/usage/", authMiddleware, usageRoute);

// // Default route
// app.get("/", (req, res) => {
//   res.send("API is running...");
// });

// // ---------------------------
// // SOCKET.IO SERVER SETUP
// // ---------------------------
// const server = http.createServer(app);

// const io = new Server(server, {
//   cors: {
//     origin: "*", // You can restrict to frontend URL
//     methods: ["GET", "POST"],
//   },
// });

// // Initialize socket logic
// initSocket(io);
// console.log("Socket.io server initialized");

// // ------------------------------
// // Start server
// const PORT = process.env.PORT || 5000;
// server.listen(PORT, () => {
//   console.log(
//     `Node Server Running in ${process.env.DEV_MODE} Mode on port ${PORT}...`.bgGreen.black
//   );
// });
const express = require("express");
const cors = require("cors");
const colors = require("colors");
const morgan = require("morgan");
const dotenv = require("dotenv");
const http = require("http");
const { Server } = require("socket.io");

// Import database and routes
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const notesRoutes = require("./routes/notesRoutes");
const connectionRequestRoutes = require("./routes/connectionRequestRoutes");
const messageRoutes = require("./routes/messageroute"); // ⭐ ADD THIS
const adminRoute = require("./routes/adminRoute");
const postRoutes = require("./routes/postRoutes");
const profileRoute = require("./routes/profileRoute");
const usageRoute = require("./routes/usageRoute");
const authMiddleware = require("./middlewares/authMiddleware");
const { scheduleCleanupJob } = require("./scheduledJobs/cleanupJob");

// Socket handler
const initSocket = require("./socket/socket");

dotenv.config();

// Initialize Express app
const app = express();

// Middlewares
app.use(express.json());
app.use(cors());
app.use(morgan("dev"));

// Connect to MongoDB
connectDB();
scheduleCleanupJob();

// ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/notes", authMiddleware, notesRoutes);
app.use("/api/connections", authMiddleware, connectionRequestRoutes);
app.use("/api/messages",  messageRoutes); // ⭐ MUST
app.use("/api/admin", adminRoute);
app.use("/api/post", authMiddleware, postRoutes);
app.use("/api/profile", authMiddleware, profileRoute);
app.use("/api/usage/", authMiddleware, usageRoute);

// Default route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// ---------------------------
// SOCKET.IO SERVER SETUP
// ---------------------------
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

// Initialize socket logic
initSocket(io);

// ------------------------------
// Start server
const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(
    `Node Server Running on port ${PORT}...`.bgGreen.black
  );
});
