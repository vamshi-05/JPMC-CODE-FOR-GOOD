
const mongoose = require('mongoose');
const eventSchema = new mongoose.Schema(
  {
  name:        String,
  description: String,
  startTime:   Date,
  endTime:     Date,
location: {
  address:    String,        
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
