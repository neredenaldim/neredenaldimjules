const express = require('express');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const assistant = require('./assistant');

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));

const sessions = {};

function readDB() {
  try {
    return JSON.parse(fs.readFileSync(path.join(__dirname, 'db.json')));
  } catch (e) {
    return { users: [] };
  }
}

function writeDB(data) {
  fs.writeFileSync(path.join(__dirname, 'db.json'), JSON.stringify(data, null, 2));
}

function parseCookies(req) {
  const list = {};
  const rc = req.headers.cookie;
  if (rc) {
    rc.split(';').forEach(cookie => {
      const parts = cookie.split('=');
      list[parts.shift().trim()] = decodeURI(parts.join('='));
    });
  }
  return list;
}

function authUser(req) {
  const cookies = parseCookies(req);
  const token = cookies.token;
  return token && sessions[token];
}

app.post('/signup', (req, res) => {
  const { username, email, password } = req.body;
  const db = readDB();
  if (db.users.find(u => u.username === username)) {
    return res.status(400).json({ message: 'Kullanıcı adı mevcut' });
  }
  db.users.push({ username, email, password, credentials: {} });
  writeDB(db);
  res.json({ message: 'Kayıt başarılı' });
});

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const db = readDB();
  const user = db.users.find(u => u.username === username && u.password === password);
  if (!user) {
    return res.status(401).json({ message: 'Geçersiz bilgiler' });
  }
  const token = crypto.randomBytes(16).toString('hex');
  sessions[token] = username;
  res.setHeader('Set-Cookie', `token=${token}; HttpOnly`);
  res.json({ message: 'Giriş başarılı' });
});

app.get('/panel', (req, res) => {
  if (!authUser(req)) {
    return res.redirect('/login.html');
  }
  res.sendFile(path.join(__dirname, 'panel.html'));
});

app.get('/session', (req, res) => {
  res.json({ loggedIn: !!authUser(req) });
});

app.post('/credentials', (req, res) => {
  const username = authUser(req);
  if (!username) {
    return res.status(401).json({ message: 'Yetkisiz' });
  }
  const db = readDB();
  const user = db.users.find(u => u.username === username);
  user.credentials = req.body;
  writeDB(db);
  assistant.start(req.body);
  res.json({ message: 'Bilgiler kaydedildi' });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
