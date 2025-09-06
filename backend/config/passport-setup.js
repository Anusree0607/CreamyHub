// const passport = require('passport');
// const GoogleStrategy = require('passport-google-oauth20').Strategy;
// const User = require('../models/User');
// require('dotenv').config();

// // This saves the user's ID into the session cookie
// passport.serializeUser((user, done) => {
//   done(null, user.id);
// });

// // This retrieves the user's data from the database using the ID from the session cookie
// passport.deserializeUser((id, done) => {
//   User.findById(id).then(user => {
//     done(null, user);
//   });
// });

// // Google Strategy
// passport.use(
//   new GoogleStrategy(
//     {
//       clientID: process.env.GOOGLE_CLIENT_ID,
//       clientSecret: process.env.GOOGLE_CLIENT_SECRET,
//       callbackURL: '/auth/google/callback',
//       proxy: true
//     },
//     async (accessToken, refreshToken, profile, done) => {
//       // Check if user already exists in our DB
//       const existingUser = await User.findOne({ googleId: profile.id });
//       if (existingUser) {
//         // Already have this user
//         return done(null, existingUser);
//       } else {
//         // If not, create a new user in our DB
//         const newUser = await new User({
//           googleId: profile.id,
//           username: profile.displayName, // Or profile.emails[0].value
//         }).save();
//         return done(null, newUser);
//       }
//     }
//   )
// );


// // ... (keep all the Google Strategy code from before)

// // Local Strategy
// const LocalStrategy = require('passport-local').Strategy;

// passport.use(new LocalStrategy(
//   async (username, password, done) => {
//     try {
//       const user = await User.findOne({ username: username });
//       if (!user) {
//         return done(null, false, { message: 'Incorrect username.' });
//       }
//       if (!user.password) { // User signed up with Google, has no password
//         return done(null, false, { message: 'Please log in with Google.' });
//       }
//       const isMatch = await bcrypt.compare(password, user.password);
//       if (!isMatch) {
//         return done(null, false, { message: 'Incorrect password.' });
//       }
//       return done(null, user);
//     } catch (err) {
//       return done(err);
//     }
//   }
// ));








// backend/config/passport-setup.js
// (Replace the entire file content with this)

const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const LocalStrategy = require('passport-local').Strategy;
const User = require('../models/User');
const bcrypt = require('bcrypt');
require('dotenv').config();

passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser((id, done) => {
  User.findById(id).then(user => {
    done(null, user);
  });
});

// Google Strategy - Updated to save email
passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: '/auth/google/callback',
      proxy: true
    },
    async (accessToken, refreshToken, profile, done) => {
      const existingUser = await User.findOne({ email: profile.emails[0].value });
      if (existingUser) {
        return done(null, existingUser);
      } else {
        const newUser = await new User({
          googleId: profile.id,
          email: profile.emails[0].value,
          username: profile.displayName,
        }).save();
        return done(null, newUser);
      }
    }
  )
);

// Local Strategy - Updated to use email instead of username
passport.use(new LocalStrategy({ usernameField: 'email' },
  async (email, password, done) => {
    try {
      const user = await User.findOne({ email: email.toLowerCase() });
      if (!user) {
        return done(null, false, { message: 'That email is not registered.' });
      }
      if (!user.password) {
        return done(null, false, { message: 'Please log in with Google.' });
      }
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return done(null, false, { message: 'Password incorrect.' });
      }
      return done(null, user);
    } catch (err) {
      return done(err);
    }
  }
));