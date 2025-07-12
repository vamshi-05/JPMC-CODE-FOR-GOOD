const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  registeredEvents: [{ type: mongoose.Schema.Types.ObjectId, ref: 'events' }],
  attendedEvents: [{ type: mongoose.Schema.Types.ObjectId, ref: 'events' }], 
  createdAt: { type: Date, default: Date.now },
});

const User = mongoose.model("user", userSchema);
module.exports = User;
