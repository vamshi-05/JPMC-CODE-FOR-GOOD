// models/event.model.js   (CommonJS style to match your auth code)
const mongoose = require('mongoose');
                              // loads .env



const eventSchema = new mongoose.Schema(
  {
  name:        String,
  description: String,
  startTime:   Date,
  endTime:     Date,
location: {
  address:    String,              // 👈 human-readable name
  coordinates: {
    type:  [Number],               // [longitude, latitude]
    index: '2dsphere'              // for geospatial queries
  }
},
  volunteers:  [mongoose.Schema.Types.ObjectId],
  seats:       Number,
  createdAt:   Date,
  updatedAt:   Date
  }
);

module.exports = mongoose.model('events', eventSchema);
