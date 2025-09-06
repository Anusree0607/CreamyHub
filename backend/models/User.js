// const mongoose = require('mongoose');

// const UserSchema = new mongoose.Schema({
//   googleId: {
//     type: String,
//     // Not required, because user can sign up with username/password
//   },
//   username: {
//     type: String,
//     required: true,
//     unique: true,
//   },
//   password: {
//     type: String,
//     // Not required, because user can sign up with Google
//   },
//   createdAt: {
//     type: Date,
//     default: Date.now,
//   },
// });

// module.exports = mongoose.model('user', UserSchema);




// backend/models/User.js

const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  googleId: {
    type: String,
  },
  // Email will be our main identifier now
  email: {
    type: String,
    required: true,
    unique: true,
  },
  // Username is now optional, just for display
  username: {
    type: String,
  },
  password: {
    type: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('user', UserSchema);