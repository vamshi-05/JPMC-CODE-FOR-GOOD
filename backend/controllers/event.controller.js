// controllers/event.controller.js
const EventModel = require('../models/event.model');
const UserModel = require('../models/user.model'); // Import User Model

const getAllEvents = async (req, res) => {
  try {
    const now = new Date();

    // Do both queries in parallel
    const [current, upcoming] = await Promise.all([
      // 1️⃣  CURRENT  (startTime ≤ now ≤ endTime)
      EventModel
        .find({
          startTime: { $lte: now },
          endTime:   { $gte: now }
        })
        .sort({ endTime: 1 }),          // finishes first → first in list

      // 2️⃣  UPCOMING (startTime > now)
      EventModel
        .find({
          startTime: { $gt: now }
        })
        .sort({ startTime: 1 })         // starts soonest → first in list
    ]);

    res.json({ current, upcoming });
  } catch (err) {
    res.status(500).json({ message: 'Server error', err });
  }
};

const registerForEvent = async (req, res) => {
  const { eventId, userId } = req.body;

  try {
    const event = await EventModel.findById(eventId);
    const user = await UserModel.findById(userId);

    if (!event) {
      return res.status(404).json({ message: 'Event not found.' });
    }
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    if (user.registeredEvents.includes(eventId) && event.volunteers.includes(userId)) {
      return res.status(400).json({ message: 'You are already registered for this event.' });
    }

    if (event.seats <= 0) {
      return res.status(400).json({ message: 'No seats available for this event.' });
    }

    event.seats -= 1;
    user.registeredEvents.push(eventId);
    event.volunteers.push(userId);

    await event.save();
    await user.save();

    res.status(200).json({ message: 'Successfully registered for the event!' });
  } catch (error) {
    console.error('Error registering for event:', error);
    res.status(500).json({ message: 'Server error during registration.' });
  }
};

module.exports = { getAllEvents, registerForEvent };
