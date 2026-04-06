import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import Summary from './Summary';
import Charts from './Charts';
import Transactions from './Transactions';
import Insights from './Insights';

const Dashboard = () => {
  const { selectedRole, setSelectedRole } = useContext(AppContext);

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>💰 Finance Dashboard</h1>
          <select
            className="role-selector"
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
          >
            <option value="viewer">👁️ Viewer Mode</option>
            <option value="admin">⚙️ Admin Mode</option>
          </select>
        </div>
        <p className="role-info">
          {selectedRole === 'viewer'
            ? '👁️ You are in Viewer mode. You can only view data.'
            : '⚙️ You are in Admin mode. You can add and edit transactions.'}
        </p>
      </header>

      <main className="dashboard-content">
        <Summary />
        <Charts />
        <Transactions />
        <Insights />
      </main>
    </div>
  );
};

export default Dashboard;