// const express = require('express');
// const passport = require('passport');
// const bcrypt = require('bcrypt');
// const User = require('../models/User');
// const router = express.Router();

// // ---- Google Auth Routes ----
// // The route to start the Google login process
// router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

// // The callback route that Google redirects to after login
// router.get(
//   '/google/callback',
//   passport.authenticate('google', { failureRedirect: 'http://localhost:3000/login' }),
//   (req, res) => {
//     // Successful authentication, redirect home.
//     res.redirect('http://localhost:3000/dashboard');
//   }
// );

// // ---- Local Auth Routes ----
// // Register a new user with username and password
// router.post('/register', async (req, res) => {
//     const { username, password } = req.body;
//     try {
//         let user = await User.findOne({ username });
//         if (user) {
//             return res.status(400).json({ msg: 'User already exists' });
//         }
//         const salt = await bcrypt.genSalt(10);
//         const hashedPassword = await bcrypt.hash(password, salt);
//         user = new User({ username, password: hashedPassword });
//         await user.save();
//         req.login(user, (err) => { // Log the user in after registration
//             if (err) throw err;
//             res.status(201).json(user);
//         });
//     } catch (err) {
//         res.status(500).send('Server Error');
//     }
// });

// // Login with username and password
// router.post('/login', (req, res, next) => {
//     passport.authenticate('local', (err, user, info) => {
//         if (err) return next(err);
//         if (!user) return res.status(400).json({ msg: 'Invalid credentials' });
//         req.logIn(user, (err) => {
//             if (err) return next(err);
//             return res.status(200).json(user);
//         });
//     })(req, res, next);
// });


// // ---- General Auth Routes ----
// // Check user's login status
// router.get('/status', (req, res) => {
//   if (req.isAuthenticated()) {
//     res.status(200).json({ user: req.user });
//   } else {
//     res.status(200).json({ user: null });
//   }
// });

// // Logout user
// router.get('/logout', (req, res, next) => {
//   req.logout((err) => {
//     if (err) { return next(err); }
//     res.redirect('http://localhost:3000/login');
//   });
// });

// module.exports = router;





// backend/routes/auth.js
// (Replace the entire file content with this)

const express = require('express');
const passport = require('passport');
const bcrypt = require('bcrypt');
const User = require('../models/User');
const router = express.Router();

// Google Auth Routes (no changes here)
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
router.get(
  '/google/callback',
  passport.authenticate('google', { failureRedirect: 'http://localhost:3000/login' }),
  (req, res) => {
    res.redirect('http://localhost:3000/');
  }
);

// Local Auth - Register with Email
router.post('/register', async (req, res) => {
    const { email, password, username } = req.body;
    try {
        let user = await User.findOne({ email: email.toLowerCase() });
        if (user) {
            return res.status(400).json({ msg: 'User already exists' });
        }
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        user = new User({
            email: email.toLowerCase(),
            username: username || email.split('@')[0], // Default username from email
            password: hashedPassword
        });
        await user.save();
        req.login(user, (err) => {
            if (err) throw err;
            res.status(201).json(user);
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Local Auth - Login with Email
router.post('/login', (req, res, next) => {
    passport.authenticate('local', (err, user, info) => {
        if (err) return next(err);
        if (!user) return res.status(400).json({ msg: info.message });
        req.logIn(user, (err) => {
            if (err) return next(err);
            return res.status(200).json(user);
        });
    })(req, res, next);
});

// General Auth Routes
router.get('/status', (req, res) => {
  if (req.isAuthenticated()) {
    res.status(200).json({ user: req.user });
  } else {
    res.status(200).json({ user: null });
  }
});

router.get('/logout', (req, res, next) => {
  req.logout((err) => {
    if (err) { return next(err); }
    res.redirect('http://localhost:3000/');
  });
});

module.exports = router;