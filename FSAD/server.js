import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3003;

// Middleware
app.use(cors());
app.use(express.json());

// Import data
import { electionStats, liveUpdates, issueCategories } from './src/data/electionData.js';
import { users } from './src/data/users.js';
import { loadData, saveData } from './dataManager.js';

// Load persistent data
let data = loadData();

// API Routes
app.get('/api/election-stats', (req, res) => {
  res.json(electionStats);
});

app.get('/api/live-updates', (req, res) => {
  res.json(liveUpdates);
});

app.get('/api/issue-categories', (req, res) => {
  res.json(issueCategories);
});

app.get('/api/recent-issues', (req, res) => {
  res.json(data.recentIssues);
});

app.get('/api/forum-threads', (req, res) => {
  res.json(data.forumThreads);
});

app.post('/api/login', (req, res) => {
  const { username, password, role } = req.body;
  const user = users.find(u => u.username === username && u.password === password && u.role === role);
  if (user) {
    res.json({ success: true, user });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});

app.post('/api/report-issue', (req, res) => {
  const { title, category, details } = req.body;
  const newIssue = {
    id: data.recentIssues.length + 1,
    title,
    category,
    status: 'Pending review',
    time: new Date().toLocaleString(),
  };
  data.recentIssues.push(newIssue);
  saveData(data);
  res.json({ success: true, issue: newIssue });
});

app.post('/api/forum-post', (req, res) => {
  const { title } = req.body;
  const newPost = {
    id: data.forumThreads.length + 1,
    author: 'New User',
    title,
    replies: 0,
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };
  data.forumThreads.push(newPost);
  saveData(data);
  res.json({ success: true, post: newPost });
});

app.post('/api/enroll-voter', (req, res) => {
  const { name, idNumber, district } = req.body;
  const newVoter = {
    id: data.enrolledVoters.length + 1,
    name,
    idNumber,
    district,
    enrolledAt: new Date().toISOString(),
  };
  data.enrolledVoters.push(newVoter);
  saveData(data);
  res.json({ success: true, voter: newVoter });
});

app.get('/api/enrolled-voters', (req, res) => {
  res.json(data.enrolledVoters);
});

// Serve static files from the React app build directory
app.use(express.static(path.join(__dirname, 'dist')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});