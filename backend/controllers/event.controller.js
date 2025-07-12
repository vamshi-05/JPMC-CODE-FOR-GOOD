// controllers/event.controller.js
const EventModel = require('../models/event.model');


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

module.exports = { getAllEvents };
