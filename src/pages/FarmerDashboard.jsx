import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTranslation } from 'react-i18next';

const FarmerDashboard = () => {
  const { user } = useAuth();
  const { t, i18n } = useTranslation();
  const [activeTab, setActiveTab] = useState('overview');

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  // Get current date and calculate relative dates
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const dayAfterTomorrow = new Date(today);
  dayAfterTomorrow.setDate(today.getDate() + 2);
  const nextWeek = new Date(today);
  nextWeek.setDate(today.getDate() + 7);
  const nextMonth = new Date(today);
  nextMonth.setMonth(today.getMonth() + 1);

  const formatDate = (date) => date.toISOString().split('T')[0];

  // Mock farmer-specific data with present dates
  const farmData = {
    location: user.location || 'Not specified',
    farmSize: user.farmSize || 'Not specified',
    totalArea: 5.2, // in hectares
    currentCrops: ['Rice', 'Wheat'],
    upcomingTasks: [
      { id: 1, task: t('farmerDashboard.farmTasks.fertilizer'), dueDate: formatDate(dayAfterTomorrow), priority: 'high', status: 'pending', category: t('farmerDashboard.taskCategories.fertilization') },
      { id: 2, task: t('farmerDashboard.farmTasks.diseaseCheck'), dueDate: formatDate(nextWeek), priority: 'medium', status: 'pending', category: t('farmerDashboard.taskCategories.diseaseControl') },
      { id: 3, task: t('farmerDashboard.farmTasks.landPrep'), dueDate: formatDate(nextMonth), priority: 'low', status: 'pending', category: t('farmerDashboard.taskCategories.landPrep') },
      { id: 4, task: t('farmerDashboard.farmTasks.irrigation'), dueDate: formatDate(today), priority: 'high', status: 'overdue', category: t('farmerDashboard.taskCategories.irrigation') },
      { id: 5, task: t('farmerDashboard.farmTasks.pesticides'), dueDate: formatDate(tomorrow), priority: 'medium', status: 'pending', category: t('farmerDashboard.taskCategories.pestControl') }
    ],
    weatherAlerts: [
      { type: t('farmerDashboard.weatherAlertsData.rainAlert.type'), message: t('farmerDashboard.weatherAlertsData.rainAlert.message'), date: formatDate(tomorrow), title: t('farmerDashboard.weatherAlertsData.rainAlert.title') },
      { type: t('farmerDashboard.weatherAlertsData.temperatureAlert.type'), message: t('farmerDashboard.weatherAlertsData.temperatureAlert.message'), date: formatDate(nextWeek), title: t('farmerDashboard.weatherAlertsData.temperatureAlert.title') }
    ]
  };


  const categorizedTasks = {
    overdue: farmData.upcomingTasks.filter(task => task.dueDate < formatDate(today) && task.status !== 'completed'),
    dueToday: farmData.upcomingTasks.filter(task => task.dueDate === formatDate(today) && task.status !== 'completed'),
    dueThisWeek: farmData.upcomingTasks.filter(task => task.dueDate > formatDate(today) && task.dueDate <= formatDate(nextWeek) && task.status !== 'completed'),
    dueThisMonth: farmData.upcomingTasks.filter(task => task.dueDate > formatDate(nextWeek) && task.dueDate <= formatDate(nextMonth) && task.status !== 'completed')
  };

  const markTaskComplete = (taskId) => {
    // In a real app, this would update the backend
    console.log('Marking task complete:', taskId);
  };

  const marketPricesData = t('farmerDashboard.marketPricesData', { returnObjects: true });
  const marketPrices = Object.values(marketPricesData);

  const governmentSchemesData = t('farmerDashboard.governmentSchemesData', { returnObjects: true });
  const governmentSchemes = Object.values(governmentSchemesData);

  return (
    <div className="farmer-dashboard">
      <div className="dashboard-header">
        <h1>{t('farmerDashboard.title')}</h1>
        <div className="header-controls">
          <div className="user-info">
            <span className="user-avatar">{user.avatar}</span>
            <span>{t('farmerDashboard.welcome')}, {user.name}</span>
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

      <div className="farm-overview">
        <div className="farm-card">
          <h3>{t('farmerDashboard.farmOverview')}</h3>
          <p><strong>{t('farmerDashboard.totalArea')}:</strong> {farmData.totalArea} {t('farmerDashboard.hectares')}</p>
          <p><strong>{t('farmerDashboard.activeCrops')}:</strong> {farmData.currentCrops.join(', ')}</p>
        </div>

        <div className="due-dates-summary">
          <h3>{t('farmerDashboard.dueDates')}</h3>
          <div className="due-dates-grid">
            <div className="due-item overdue">
              <span className="count">{categorizedTasks.overdue.length}</span>
              <span className="label">{t('farmerDashboard.overdue')}</span>
            </div>
            <div className="due-item due-today">
              <span className="count">{categorizedTasks.dueToday.length}</span>
              <span className="label">{t('farmerDashboard.dueToday')}</span>
            </div>
            <div className="due-item due-week">
              <span className="count">{categorizedTasks.dueThisWeek.length}</span>
              <span className="label">{t('farmerDashboard.dueThisWeek')}</span>
            </div>
            <div className="due-item due-month">
              <span className="count">{categorizedTasks.dueThisMonth.length}</span>
              <span className="label">{t('farmerDashboard.dueThisMonth')}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="dashboard-tabs">
        <button
          className={activeTab === 'tasks' ? 'active' : ''}
          onClick={() => setActiveTab('tasks')}
        >
          {t('farmerDashboard.upcomingTasks')}
        </button>
        <button
          className={activeTab === 'market' ? 'active' : ''}
          onClick={() => setActiveTab('market')}
        >
          {t('farmerDashboard.marketPrices')}
        </button>
        <button
          className={activeTab === 'schemes' ? 'active' : ''}
          onClick={() => setActiveTab('schemes')}
        >
          {t('farmerDashboard.governmentSchemes')}
        </button>
        <button
          className={activeTab === 'weather' ? 'active' : ''}
          onClick={() => setActiveTab('weather')}
        >
          {t('farmerDashboard.weatherAlerts')}
        </button>
      </div>

      <div className="dashboard-content">
        {activeTab === 'tasks' && (
          <div className="tasks-section">
            <h2>{t('farmerDashboard.upcomingTasks')}</h2>

            {/* Due Dates Overview */}
            <div className="due-dates-overview">
              {Object.entries(categorizedTasks).map(([category, tasks]) => (
                tasks.length > 0 && (
                  <div key={category} className="due-category">
                    <h3>{t(`farmerDashboard.${category.replace(/([A-Z])/g, '_$1').toLowerCase()}`)} ({tasks.length})</h3>
                    <div className="tasks-list">
                      {tasks.map((task) => (
                        <div key={task.id} className={`task-item ${task.priority} ${task.status}`}>
                          <div className="task-content">
                            <h4>{task.task}</h4>
                            <p>{t('farmerDashboard.dueDates')}: {task.dueDate}</p>
                            <span className="task-category">{task.category}</span>
                          </div>
                          <div className="task-priority">
                            <span className={`priority-badge ${task.priority}`}>
                              {task.priority}
                            </span>
                          </div>
                          <div className="task-actions">
                            <button
                              className="action-btn complete"
                              onClick={() => markTaskComplete(task.id)}
                            >
                              {t('farmerDashboard.markComplete')}
                            </button>
                            <button className="action-btn secondary">
                              {t('farmerDashboard.viewDetails')}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              ))}
            </div>

            <div className="quick-actions">
              <h3>{t('farmerDashboard.quickActions')}</h3>
              <div className="action-buttons">
                <button className="action-btn primary">{t('farmerDashboard.askExpert')}</button>
                <button className="action-btn secondary">{t('farmerDashboard.viewReports')}</button>
                <button className="action-btn secondary">{t('farmerDashboard.manageCrops')}</button>
                <button className="action-btn secondary">{t('farmerDashboard.scheduleIrrigation')}</button>
                <button className="action-btn secondary">{t('farmerDashboard.applyFertilizer')}</button>
                <button className="action-btn secondary">{t('farmerDashboard.pestControl')}</button>
                <button className="action-btn secondary">{t('farmerDashboard.harvestReady')}</button>
              </div>
            </div>

            <button className="action-btn primary add-task">{t('farmerDashboard.addTask')}</button>
          </div>
        )}

        {activeTab === 'market' && (
          <div className="market-section">
            <h2>{t('farmerDashboard.currentMarketPrices')}</h2>
            <div className="prices-grid">
              {marketPrices.map((item, index) => (
                <div key={index} className="price-card">
                  <h3>{item.crop}</h3>
                  <div className="price-info">
                    <span className="price">{item.price}</span>
                    <span className={`trend ${item.trend}`}>
                      {item.change}
                    </span>
                  </div>
                  <button className="action-btn secondary">{t('farmerDashboard.viewDetails')}</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'schemes' && (
          <div className="schemes-section">
            <h2>{t('farmerDashboard.governmentSchemesSupport')}</h2>
            <div className="schemes-list">
              {governmentSchemes.map((scheme, index) => (
                <div key={index} className="scheme-card">
                  <div className="scheme-info">
                    <h3>{scheme.name}</h3>
                    <p>{scheme.description}</p>
                  </div>
                  <div className="scheme-status">
                    <span className={`status-badge ${scheme.status.toLowerCase().replace(' ', '-')}`}>
                      {scheme.status === 'Eligible' && t('farmerDashboard.eligible')}
                      {scheme.status === 'Applied' && t('farmerDashboard.applied')}
                      {scheme.status === 'Not Applied' && t('farmerDashboard.notApplied')}
                    </span>
                  </div>
                  <div className="scheme-actions">
                    {scheme.status === 'Not Applied' && (
                      <button className="action-btn primary">{t('farmerDashboard.applyNow')}</button>
                    )}
                    {scheme.status === 'Applied' && (
                      <button className="action-btn secondary">{t('farmerDashboard.checkStatus')}</button>
                    )}
                    {scheme.status === 'Eligible' && (
                      <button className="action-btn primary">{t('farmerDashboard.claimBenefits')}</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'weather' && (
          <div className="weather-alerts-section">
            <h2>{t('farmerDashboard.weatherAlerts')} & {t('farmerDashboard.weatherRecommendations.title')}</h2>
            <div className="alerts-list">
              {farmData.weatherAlerts.map((alert, index) => (
                <div key={index} className={`alert-card ${alert.type}`}>
                  <div className="alert-icon">
                    {alert.type === 'rain' ? '🌧️' : '🌡️'}
                  </div>
                  <div className="alert-content">
                    <h4>{alert.title}</h4>
                    <p>{alert.message}</p>
                    <small>{alert.date}</small>
                  </div>
                  <div className="alert-actions">
                    <button className="action-btn secondary">{t('farmerDashboard.viewDetails')}</button>
                  </div>
                </div>
              ))}
            </div>
            <div className="weather-recommendations">
              <h3>{t('farmerDashboard.weatherRecommendations.title')}</h3>
              <ul>
                {t('farmerDashboard.weatherRecommendations.actions', { returnObjects: true }).map((action, index) => (
                  <li key={index}>{action}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FarmerDashboard;