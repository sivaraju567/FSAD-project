// dataManager.js
// This module handles loading and saving persistent data for the application

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Default data structure
const defaultData = {
  recentIssues: [
    {
      id: 1,
      title: "Voting Machine Malfunction",
      description: "Machine not registering votes properly",
      category: "Technical Issues",
      status: "Open",
      reportedBy: "John Doe",
      timestamp: "2024-01-15T10:30:00Z"
    },
    {
      id: 2,
      title: "Long Queue at Polling Station",
      description: "Excessive wait times causing voter frustration",
      category: "Crowd Management",
      status: "Resolved",
      reportedBy: "Jane Smith",
      timestamp: "2024-01-14T14:20:00Z"
    },
    {
      id: 3,
      title: "Ballot Paper Shortage",
      description: "Insufficient ballot papers at East Polling Centre",
      category: "Logistics",
      status: "Under Review",
      reportedBy: "Mike Johnson",
      timestamp: "2024-01-13T09:15:00Z"
    }
  ],
  forumThreads: [
    {
      id: 1,
      title: "Election Security Concerns",
      author: "SecurityExpert",
      content: "What measures are in place to ensure election integrity?",
      replies: [
        {
          id: 1,
          author: "Admin",
          content: "We have multiple layers of security including encryption and verification.",
          timestamp: "2024-01-16T09:00:00Z"
        }
      ],
      timestamp: "2024-01-15T16:45:00Z"
    },
    {
      id: 2,
      title: "Voter Registration Process",
      author: "NewVoter",
      content: "How do I register to vote?",
      replies: [],
      timestamp: "2024-01-14T11:30:00Z"
    },
    {
      id: 3,
      title: "Best Practices for Election Observation",
      author: "ObserverTeam",
      content: "What are the best practices for documenting election anomalies?",
      replies: [
        {
          id: 1,
          author: "ExperiencedObserver",
          content: "Always take photos and note timestamps.",
          timestamp: "2024-01-13T14:20:00Z"
        }
      ],
      timestamp: "2024-01-12T10:00:00Z"
    }
  ],
  enrolledVoters: []
};

// File path for data storage
const dataFilePath = path.join(__dirname, 'data.json');

// Load data from file or return default
export function loadData() {
  try {
    if (fs.existsSync(dataFilePath)) {
      const data = fs.readFileSync(dataFilePath, 'utf8');
      return { ...defaultData, ...JSON.parse(data) };
    }
  } catch (error) {
    console.error('Error loading data:', error);
  }
  return defaultData;
}

// Save data to file
export function saveData(data) {
  try {
    fs.writeFileSync(dataFilePath, JSON.stringify(data, null, 2));
  } catch (error) {
    console.error('Error saving data:', error);
  }
}