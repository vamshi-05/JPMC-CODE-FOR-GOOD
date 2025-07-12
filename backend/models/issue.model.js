
const mongoose = require('mongoose');

const issueSchema = new mongoose.Schema({
  eventId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'event'
  },
  reportedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'user'
  },
  title: {
    type: String,
    trim: true
  },
  description: {
    type: String
  },
  tags: {
    type: String,
    default: ''
  },
  images: [
    {
      blob: {
        type: Buffer
      }
    }
  ],
  location: {
    longitude: {
      type: Number
    },
    latitude: {
      type: Number
    }
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('issue', issueSchema);
