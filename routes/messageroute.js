// const express = require("express");
// const { sendMessage, getMessages } = require("../controllers/messagecontroller");
// const authMiddleware = require("../middlewares/authMiddleware");

// const router = express.Router();

// router.post("/send", authMiddleware, sendMessage);
// router.get("/get/:userId", authMiddleware, getMessages);

// // module.exports = router;

// // backend/routes/messageRoutes.js
// const express = require("express");
// const router = express.Router();
// const { sendMessage, getMessages } = require("../controllers/messagecontroller");
// // const authMiddleware = require("../middlewares/authMiddleware"); // optionally enable

// // If you want quick dev without auth: keep routes public.
// // For production enable authMiddleware.
// router.post("/send", /* authMiddleware, */ sendMessage);
// router.get("/get/:userId", /* authMiddleware, */ getMessages);

// module.exports = router;
// const express = require("express");
// const { sendMessage, getMessages } = require("../controllers/messagecontroller");

// const router = express.Router();

// // TEMP: Removed authMiddleware for testing
// router.post("/send", sendMessage);
// router.get("/get/:userId", getMessages);

// module.exports = router;

const express = require("express");
const { sendMessage, getMessages } = require("../controllers/messagecontroller");

const router = express.Router();

router.post("/send", sendMessage);

// ❗ GET को POST में बदल रहे हैं (क्योंकि body भेजनी है)
router.post("/history", getMessages);

module.exports = router;
