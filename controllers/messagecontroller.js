// const Message = require("../models/message");

// exports.sendMessage = async (req, res) => {
//   try {
//     const { receiver, text } = req.body;
//     const sender = req.user.id;
//       console.log("Sender ID:", sender);
//       console.log("Receiver ID:", receiver);
//       console.log("Message Text:", text);   
//     const msg = await Message.create({ sender, receiver, text });

//     res.status(200).json({ success: true, message: msg });
//   } catch (error) {
//     res.status(500).json({ success: false, message: "Server Error" });
//   }
// };

// exports.getMessages = async (req, res) => {
//   try {
//     const { userId } = req.params;
//     const sender = req.user.id;

//     const messages = await Message.find({
//       $or: [
//         { sender, receiver: userId },
//         { sender: userId, receiver: sender },
//       ],
//     });

//     res.status(200).json({ success: true, messages });
//   } catch (error) {
//     res.status(500).json({ success: false });
//   }
// };

// backend/controllers/messageController.js
const Message = require("../models/message");

exports.sendMessage = async (req, res) => {
  try {
    const { sender, receiver, text } = req.body;

    if (!sender || !receiver || !text) {
      return res.status(400).json({ success: false, message: "Missing fields" });
    }

    const newMsg = await Message.create({ sender, receiver, text });

    res.json({ success: true, message: newMsg });
  } catch (error) {
    res.status(500).json({ success: false, error });
  }
};

exports.getMessages = async (req, res) => {
  try {
    const { sender, receiver } = req.body;

    if (!sender || !receiver) {
      return res.status(400).json({ success: false, message: "Missing sender/receiver" });
    }

    const msgs = await Message.find({
      $or: [
        { sender, receiver },
        { sender: receiver, receiver: sender }
      ]
    });

    res.json({ success: true, messages: msgs });
  } catch (error) {
    res.status(500).json({ success: false, error });
  }
};
