import React, { useState, useEffect } from 'react';
import DashboardLayout from '../layouts/Dashboard';
import Button from '../components/Button';

export default function DiscussionForum() {
  const [threads, setThreads] = useState([]);
  const [newPost, setNewPost] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    // MOCK DATA: Pre-load some fake discussion threads since the backend is offline
    setThreads([
      { id: 1, author: 'ElectionAdmin', title: 'Welcome to the Election Discussion!', time: '2 hours ago', replies: 5 },
      { id: 2, author: 'Voter_Jane', title: 'Suggestion: Improve signage at the East District polling station.', time: '4 hours ago', replies: 12 }
    ]);
  }, []);

  const handlePost = async (event) => {
    event.preventDefault();
    if (!newPost.trim()) return;
    
    // MOCK POST: Simulate a successful post to the forum
    const newTopic = {
      id: Date.now(),
      author: 'You (Local Preview)',
      title: newPost.trim(),
      time: 'Just now',
      replies: 0
    };

    setThreads([newTopic, ...threads]);
    setNewPost('');
    setStatus('Your suggestion was posted successfully! (Mocked)');
    
    setTimeout(() => setStatus(''), 2800);
  };

  const menuItems = [
    { label: 'Home', path: '/' },
    { label: 'Discussion Forum', path: '/forum' },
    { label: 'Report Issue', path: '/report-issue' },
  ];

  return (
    <DashboardLayout role="Citizen" menuItems={menuItems}>
      <h2>Discussion Forum</h2>
      <p className="page-intro">Connect with voters, observers, and analysts to exchange insights and ask questions.</p>
      <div className="panel forum-panel">
        <form onSubmit={handlePost}>
          <label>
            New discussion topic
            <textarea value={newPost} onChange={(e) => setNewPost(e.target.value)} placeholder="Share an idea or ask about voter safety..." />
          </label>
          <div className="forum-actions">
            <Button type="submit">Post topic</Button>
            {status && <span className="status-message">{status}</span>}
          </div>
        </form>

        <div className="forum-list">
          {threads.map((thread) => (
            <article key={thread.id} className="forum-item">
              <div className="forum-meta">
                <strong>{thread.author}</strong>
                <span>{thread.time}</span>
              </div>
              <h3>{thread.title}</h3>
              <p>{thread.replies} replies</p>
            </article>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
