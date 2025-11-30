import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTranslation } from 'react-i18next';
import { questionsData } from '../data/questions';

const HelpDashboard = () => {
  const { user } = useAuth();
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Calculate help statistics
  const totalQuestions = questionsData.length;
  const answeredQuestions = questionsData.filter(q => q.status === 'answered').length;
  const pendingQuestions = questionsData.filter(q => q.status === 'pending').length;

  // Get unique categories
  const categories = ['all', ...new Set(questionsData.map(q => q.category || 'General').filter(Boolean))];

  // Filter questions based on search and category
  const filteredQuestions = questionsData.filter(question => {
    const matchesSearch = question.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (question.answers.length > 0 && question.answers[0].answer.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || (question.category || 'General') === selectedCategory;
    return matchesSearch && matchesCategory && question.status === 'answered'; // Only show answered questions
  });

  // Get recent questions (last 5)
  const recentQuestions = questionsData
    .filter(q => q.status === 'answered')
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  // Get popular categories with counts
  const categoryStats = questionsData.reduce((acc, q) => {
    const category = q.category || 'General';
    acc[category] = (acc[category] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="help-dashboard">
      <div className="dashboard-header">
        <h1>Help & Support Center</h1>
        <p>Find answers to common farming questions and get expert advice</p>
      </div>

      <div className="help-stats">
        <div className="stat-card">
          <h3>{totalQuestions}</h3>
          <p>Total Questions</p>
        </div>
        <div className="stat-card">
          <h3>{answeredQuestions}</h3>
          <p>Answered</p>
        </div>
        <div className="stat-card">
          <h3>{Math.round((answeredQuestions / totalQuestions) * 100)}%</h3>
          <p>Resolution Rate</p>
        </div>
        <div className="stat-card">
          <h3>{Object.keys(categoryStats).length}</h3>
          <p>Categories</p>
        </div>
      </div>

      <div className="dashboard-tabs">
        <button
          className={activeTab === 'overview' ? 'active' : ''}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button
          className={activeTab === 'questions' ? 'active' : ''}
          onClick={() => setActiveTab('questions')}
        >
          Browse Questions
        </button>
        <button
          className={activeTab === 'categories' ? 'active' : ''}
          onClick={() => setActiveTab('categories')}
        >
          Categories
        </button>
      </div>

      <div className="dashboard-content">
        {activeTab === 'overview' && (
          <div className="overview-section">
            <div className="overview-grid">
              <div className="overview-card">
                <h3>📚 Recent Q&A</h3>
                <div className="recent-questions">
                  {recentQuestions.map(question => (
                    <div key={question.id} className="recent-item">
                      <div className="question-preview">
                        <strong>Q:</strong> {typeof question.question === 'object' ? question.question[i18n.language] || question.question.en : question.question.substring(0, 80)}...
                      </div>
                      <div className="answer-preview">
                        <strong>A:</strong> {typeof question.answers[0]?.answer === 'object' ? question.answers[0]?.answer[i18n.language] || question.answers[0]?.answer.en : question.answers[0]?.answer.substring(0, 100)}...
                      </div>
                      <small>By {question.answers[0]?.answeredBy} • {question.date}</small>
                    </div>
                  ))}
                </div>
              </div>

              <div className="overview-card">
                <h3>🏷️ Popular Categories</h3>
                <div className="category-list">
                  {Object.entries(categoryStats).slice(0, 6).map(([category, count]) => (
                    <div key={category} className="category-item">
                      <span className="category-name">{category}</span>
                      <span className="category-count">{count} questions</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="overview-card">
                <h3>💡 Quick Tips</h3>
                <div className="tips-list">
                  <div className="tip-item">
                    <span className="tip-icon">🌱</span>
                    <span>Check soil pH regularly for optimal crop growth</span>
                  </div>
                  <div className="tip-item">
                    <span className="tip-icon">💧</span>
                    <span>Water crops early morning to reduce evaporation</span>
                  </div>
                  <div className="tip-item">
                    <span className="tip-icon">🐛</span>
                    <span>Use companion planting to naturally control pests</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'questions' && (
          <div className="questions-section">
            <div className="questions-header">
              <h2>Frequently Asked Questions</h2>
              <div className="filters">
                <input
                  type="text"
                  placeholder="Search questions and answers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="category-filter"
                >
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category === 'all' ? 'All Categories' : category}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="questions-list">
              {filteredQuestions.map(question => (
                <div key={question.id} className="question-card">
                  <div className="question-header">
                    <div className="question-meta">
                      <span className="category-badge">{question.category || 'General'}</span>
                      <span className="date">{question.date}</span>
                    </div>
                  </div>
                  <div className="question-content">
                    <h4>{typeof question.question === 'object' ? question.question[i18n.language] || question.question.en : question.question}</h4>
                  </div>

                  {question.answers.map(answer => (
                    <div key={answer.id} className="answer-section">
                      <div className="answer-header">
                        <span className="expert-info">
                          <strong>{answer.answeredBy}</strong> • {answer.expertise}
                        </span>
                        <span className="answer-date">{answer.date}</span>
                      </div>
                      <div className="answer-content">
                        <p>{typeof answer.answer === 'object' ? answer.answer[i18n.language] || answer.answer.en : answer.answer}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ))}

              {filteredQuestions.length === 0 && (
                <div className="no-results">
                  <p>No questions found matching your search.</p>
                  <p>Try different keywords or browse all categories.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'categories' && (
          <div className="categories-section">
            <h2>Question Categories</h2>
            <div className="categories-grid">
              {Object.entries(categoryStats).map(([category, count]) => (
                <div
                  key={category}
                  className="category-card"
                  onClick={() => {
                    setSelectedCategory(category);
                    setActiveTab('questions');
                  }}
                >
                  <div className="category-icon">
                    {category === 'Pest Management' && '🐛'}
                    {category === 'Soil Management' && '🌱'}
                    {category === 'Disease Management' && '🦠'}
                    {category === 'Irrigation' && '💧'}
                    {category === 'Crop Diseases' && '🌾'}
                    {category === 'General' && '❓'}
                  </div>
                  <h3>{category}</h3>
                  <p>{count} questions answered</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HelpDashboard;