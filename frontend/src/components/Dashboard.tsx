import React from 'react';

interface DashboardProps {
  username: string;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ username, onLogout }) => {
  return (
    <div className="dashboard-container">
      <div className="welcome-message">
        <h1>Welcome, {username}!</h1>
      </div>
      <div className="dashboard-content">
        <p>You have successfully logged in to the application.</p>
      </div>
      <div className="logout-container">
        <button onClick={onLogout} className="logout-button">
          Logout
        </button>
      </div>
    </div>
  );
};

export default Dashboard;