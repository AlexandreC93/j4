// const express = require('express');
// const passport = require('passport');
// const sanitizer = require('./middlewares/sanitizer');
// const securityMiddleware = require('./middlewares/security');
// const { globalLimiter } = require('./middlewares/rateLimiter');
// const errorHandler = require('./middlewares/errorHandler');
// const authRoutes = require('./modules/auth/auth.routes');
// const jwtStrategy = require('./config/passport');

const app = express();


console.log("test");

app.use(securityMiddleware);
app.use(globalLimiter);

app.use(express.json({ limit: '10kb' }));
app.use(sanitizer);

const messages = [];

app.get('/messages', (req, res) => {
    res.json(messages);
});

app.post('/messages', (req, res) => {
    const { content } = req.body;
    messages.push({ content, date: new Date() });
    res.json({ status: 'success' });
});


passport.use(jwtStrategy);
app.use(passport.initialize());

// Routes
app.use('/', authRoutes);

// Error Handler
app.use(errorHandler);

module.exports = app;
