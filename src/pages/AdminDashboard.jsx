import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTranslation } from 'react-i18next';
import { questionsData } from '../data/questions';

const AdminDashboard = () => {
  const { user } = useAuth();
  const { t, i18n } = useTranslation();
  const [activeTab, setActiveTab] = useState('overview');

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  // Mock data for admin dashboard
  const stats = {
    totalUsers: 1247,
    totalQuestions: 89,
    answeredQuestions: 67,
    pendingQuestions: 22,
    totalCrops: 10,
    activeUsers: 342
  };

  const recentUsers = [
    { id: 1, name: 'Amit Singh', role: 'farmer', location: 'Haryana', joined: '2024-11-25' },
    { id: 2, name: 'Dr. Priya Patel', role: 'expert', specialization: 'Soil Science', joined: '2024-11-24' },
    { id: 3, name: 'Raj Kumar', role: 'farmer', location: 'Punjab', joined: '2024-11-23' }
  ];

  const pendingQuestions = questionsData.filter(q => q.status === 'pending');

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <div className="header-controls">
          <div className="user-info">
            <span className="user-avatar">{user.avatar}</span>
            <span>Welcome, {user.name}</span>
          </div>
          <div className="language-selector">
            <label>{t('farmerDashboard.languageSelector')}:</label>
            <select
              value={i18n.language}
              onChange={(e) => changeLanguage(e.target.value)}
              className="language-select"
            >
              <option value="en">English</option>
              <option value="hi">हिंदी (Hindi)</option>
              <option value="te">తెలుగు (Telugu)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="dashboard-tabs">
         <button
           className={activeTab === 'overview' ? 'active' : ''}
           onClick={() => setActiveTab('overview')}
         >
           {t('adminDashboard.overview')}
         </button>
         <button
           className={activeTab === 'users' ? 'active' : ''}
           onClick={() => setActiveTab('users')}
         >
           {t('adminDashboard.userManagement')}
         </button>
         <button
           className={activeTab === 'content' ? 'active' : ''}
           onClick={() => setActiveTab('content')}
         >
           {t('adminDashboard.contentManagement')}
         </button>
         <button
           className={activeTab === 'questions' ? 'active' : ''}
           onClick={() => setActiveTab('questions')}
         >
           {t('adminDashboard.questions')}
         </button>
       </div>

      <div className="dashboard-content">
        {activeTab === 'overview' && (
          <div className="overview-section">
            <div className="stats-grid">
              <div className="stat-card">
                <h3>{stats.totalUsers}</h3>
                <p>{t('adminDashboard.totalUsers')}</p>
              </div>
              <div className="stat-card">
                <h3>{stats.activeUsers}</h3>
                <p>{t('adminDashboard.activeUsers')}</p>
              </div>
              <div className="stat-card">
                <h3>{stats.totalQuestions}</h3>
                <p>{t('adminDashboard.totalQuestions')}</p>
              </div>
              <div className="stat-card">
                <h3>{stats.answeredQuestions}</h3>
                <p>{t('adminDashboard.answered')}</p>
              </div>
              <div className="stat-card">
                <h3>{stats.pendingQuestions}</h3>
                <p>{t('adminDashboard.pending')}</p>
              </div>
              <div className="stat-card">
                <h3>{stats.totalCrops}</h3>
                <p>{t('adminDashboard.cropEntries')}</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="users-section">
            <h2>User Management</h2>
            <div className="users-table">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Role</th>
                    <th>Location/Specialization</th>
                    <th>Joined</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentUsers.map(user => (
                    <tr key={user.id}>
                      <td>{user.name}</td>
                      <td><span className={`role-badge ${user.role}`}>{user.role}</span></td>
                      <td>{user.location || user.specialization}</td>
                      <td>{user.joined}</td>
                      <td>
                        <button className="action-btn edit">Edit</button>
                        <button className="action-btn delete">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'content' && (
          <div className="content-section">
            <h2>Content Management</h2>
            <div className="content-actions">
              <button className="action-btn primary">Add New Crop</button>
              <button className="action-btn primary">Update Weather Data</button>
              <button className="action-btn primary">Manage Translations</button>
            </div>
            <div className="content-stats">
              <div className="content-item">
                <h3>Crop Information</h3>
                <p>10 crops with complete information in 3 languages</p>
                <button className="action-btn secondary">Edit Crops</button>
              </div>
              <div className="content-item">
                <h3>Weather Integration</h3>
                <p>OpenWeatherMap API with fallback data</p>
                <button className="action-btn secondary">Configure API</button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'questions' && (
          <div className="questions-section">
            <h2>{t('adminDashboard.questionManagement')}</h2>
            <div className="questions-list">
              {pendingQuestions.map(question => (
                <div key={question.id} className="question-item">
                  <div className="question-header">
                    <span className="question-text">{typeof question.question === 'object' ? question.question[i18n.language] || question.question.en : question.question}</span>
                    <span className="question-meta">by {question.askedBy} on {question.date}</span>
                  </div>
                  <div className="question-actions">
                    <button className="action-btn assign">{t('adminDashboard.assignToExpert')}</button>
                    <button className="action-btn answer">{t('adminDashboard.answer')}</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;