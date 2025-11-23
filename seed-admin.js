const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const User = require("./models/User");
require("dotenv").config();

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("DB Connected"))
  .catch(err => console.log(err));

async function createAdmin() {
  const password = "Admin@123";

  const hashedPassword = await bcrypt.hash(password, 10);

  const admin = await User.create({
    role: "admin",
    name: "Super Admin",
    username: "admin",
    email: "dushyantnagar147@gmail.com",
    password: hashedPassword,
    enrollmentNumber: "ADMIN001",
    mobile: "6267934676",
    semester: "",
    isApproved: true
  });

  console.log("Admin Created:", admin);
  process.exit();
}

createAdmin();
