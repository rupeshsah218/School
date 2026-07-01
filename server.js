require('dotenv').config();
const express = require('express');
const session = require('express-session');
const path = require('path');
const pool = require('./config/db');

const app = express();
const PORT = process.env.PORT || 3000;

// View engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
  secret: process.env.SESSION_SECRET || 'fallback-secret',
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false, maxAge: 1000 * 60 * 60 * 8 } // 8 hours
}));

// Routes
app.use('/', require('./routes/main'));
app.use('/admin', require('./routes/admin'));

// 404
app.use((req, res) => {
  res.status(404).render('404', { page: '404' });
});

// Init DB and start server
async function startServer() {
  try {
    await pool.query('SELECT 1');
    console.log('✅ Database connection verified');
    // Auto-run schema
    const fs = require('fs');
    const schema = fs.readFileSync(path.join(__dirname, 'db', 'schema.sql'), 'utf8');
    await pool.query(schema);
    console.log('✅ Database schema initialized');
  } catch (err) {
    console.error('⚠️  DB init error (server will still start):', err.message);
  }
  
  app.listen(PORT, () => {
    console.log(`\n🚀 AI-Solutions running at http://localhost:${PORT}`);
    console.log(`🔐 Admin panel: http://localhost:${PORT}/admin/login  (open from VS Code only)`);
    console.log(`📧 Contact page: http://localhost:${PORT}/contact\n`);
  });
}

startServer();
