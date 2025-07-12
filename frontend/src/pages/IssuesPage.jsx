import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

const IssuesPage = () => {
  const { token } = useAuth();
  const [issues, setIssues] = useState([]);

  useEffect(() => {
    const fetchIssues = async () => {
      try {
        const response = await fetch('/api/issues', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await response.json();
        setIssues(data);
      } catch (error) {
        console.error('Error fetching issues:', error);
      }
    };

    if (token) {
      fetchIssues();
    }
  }, [token]);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Issues</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {issues.map(issue => (
          <div key={issue._id} className="border p-4 rounded-lg">
            <h2 className="text-lg font-bold">{issue.title}</h2>
            <p>{issue.description}</p>
            <p className="text-sm text-gray-500">Status: {issue.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default IssuesPage;
