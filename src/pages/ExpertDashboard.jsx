import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTranslation } from 'react-i18next';
import { questionsData } from '../data/questions';

const ExpertDashboard = () => {
  const { user } = useAuth();
  const { t, i18n } = useTranslation();
  const [activeTab, setActiveTab] = useState('questions');

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  // Mock expert data with minimum values
  const expertStats = {
    questionsAnswered: 5,
    articlesPublished: 2,
    farmersHelped: 15,
    rating: 4.8
  };

  const pendingQuestions = questionsData.filter(q => q.status === 'pending');

  const recentArticles = [
    {
      id: 1,
      title: 'Sustainable Pest Management in Rice Cultivation',
      publishedDate: '2024-11-20',
      views: 245,
      likes: 32
    },
    {
      id: 2,
      title: 'Climate-Smart Agriculture Techniques',
      publishedDate: '2024-11-15',
      views: 189,
      likes: 28
    }
  ];

  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [answer, setAnswer] = useState('');

  const handleAnswerSubmit = (questionId) => {
    // In a real app, this would submit to backend
    console.log('Answer submitted for question:', questionId, answer);
    setAnswer('');
    setSelectedQuestion(null);
    // Update the question status to answered
  };

  return (
    <div className="expert-dashboard">
      <div className="dashboard-header">
        <h1>{t('expertDashboard.title')}</h1>
        <div className="header-controls">
          <div className="user-info">
            <span className="user-avatar">{user.avatar}</span>
            <div className="expert-details">
              <span>{user.name}</span>
              <small>{user.specialization || 'Agricultural Expert'}</small>
            </div>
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

      <div className="expert-stats">
        <div className="stat-card">
          <h3>{expertStats.questionsAnswered}</h3>
          <p>{t('expertDashboard.questionsAnswered')}</p>
        </div>
        <div className="stat-card">
          <h3>{expertStats.articlesPublished}</h3>
          <p>{t('expertDashboard.articlesPublished')}</p>
        </div>
        <div className="stat-card">
          <h3>{expertStats.farmersHelped}</h3>
          <p>{t('expertDashboard.farmersHelped')}</p>
        </div>
        <div className="stat-card">
          <h3>⭐ {expertStats.rating}</h3>
          <p>{t('expertDashboard.expertRating')}</p>
        </div>
      </div>

      <div className="dashboard-tabs">
        <button
          className={activeTab === 'questions' ? 'active' : ''}
          onClick={() => setActiveTab('questions')}
        >
          {t('expertDashboard.answerQuestions')}
        </button>
        <button
          className={activeTab === 'articles' ? 'active' : ''}
          onClick={() => setActiveTab('articles')}
        >
          {t('expertDashboard.myArticles')}
        </button>
        <button
          className={activeTab === 'create' ? 'active' : ''}
          onClick={() => setActiveTab('create')}
        >
          {t('expertDashboard.createContent')}
        </button>
        <button
          className={activeTab === 'consultations' ? 'active' : ''}
          onClick={() => setActiveTab('consultations')}
        >
          {t('expertDashboard.consultations')}
        </button>
      </div>

      <div className="dashboard-content">
        {activeTab === 'questions' && (
          <div className="questions-section">
            <h2>{t('expertDashboard.awaitingExpertise')}</h2>
            <div className="questions-list">
              {pendingQuestions.map(question => (
                <div key={question.id} className="question-card">
                  <div className="question-header">
                    <div className="question-meta">
                      <span className="category">{question.category}</span>
                      <span className="location">📍 {question.location}</span>
                      <span className="date">{question.date}</span>
                    </div>
                    <span className="asked-by">{t('help.askedQuestion', { asker: question.askedBy })}</span>
                  </div>
                  <div className="question-content">
                    <p>{typeof question.question === 'object' ? question.question[i18n.language] || question.question.en : question.question}</p>
                  </div>
                  <div className="question-actions">
                    {selectedQuestion === question.id ? (
                      <div className="answer-form">
                        <textarea
                          value={answer}
                          onChange={(e) => setAnswer(e.target.value)}
                          placeholder={t('expertDashboard.provideAnswer')}
                          rows="4"
                        />
                        <div className="form-actions">
                          <button
                            className="action-btn primary"
                            onClick={() => handleAnswerSubmit(question.id)}
                          >
                            {t('expertDashboard.submitAnswer')}
                          </button>
                          <button
                            className="action-btn secondary"
                            onClick={() => setSelectedQuestion(null)}
                          >
                            {t('expertDashboard.cancel')}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        className="action-btn primary"
                        onClick={() => setSelectedQuestion(question.id)}
                      >
                        {t('expertDashboard.answerQuestions')}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'articles' && (
          <div className="articles-section">
            <h2>My Published Articles</h2>
            <div className="articles-list">
              {recentArticles.map(article => (
                <div key={article.id} className="article-card">
                  <div className="article-content">
                    <h3>{article.title}</h3>
                    <div className="article-meta">
                      <span>Published: {article.publishedDate}</span>
                      <span>Views: {article.views}</span>
                      <span>Likes: {article.likes}</span>
                    </div>
                  </div>
                  <div className="article-actions">
                    <button className="action-btn secondary">Edit</button>
                    <button className="action-btn secondary">View</button>
                    <button className="action-btn danger">Delete</button>
                  </div>
                </div>
              ))}
            </div>
            <button className="action-btn primary">Write New Article</button>
          </div>
        )}

        {activeTab === 'create' && (
          <div className="create-section">
            <h2>Create Educational Content</h2>
            <div className="content-types">
              <div className="content-type-card">
                <h3>📝 Write Article</h3>
                <p>Create detailed articles on farming techniques, crop management, and best practices.</p>
                <button className="action-btn primary">Start Writing</button>
              </div>
              <div className="content-type-card">
                <h3>📹 Create Video</h3>
                <p>Record video tutorials and demonstrations for complex farming procedures.</p>
                <button className="action-btn primary">Record Video</button>
              </div>
              <div className="content-type-card">
                <h3>🖼️ Share Images</h3>
                <p>Upload photos of crop diseases, successful farming techniques, and equipment.</p>
                <button className="action-btn primary">Upload Images</button>
              </div>
              <div className="content-type-card">
                <h3>📊 Create Infographics</h3>
                <p>Design visual guides for crop cycles, pest identification, and farming calendars.</p>
                <button className="action-btn primary">Design Infographic</button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'consultations' && (
          <div className="consultations-section">
            <h2>Scheduled Consultations</h2>
            <div className="consultations-list">
              <div className="consultation-card upcoming">
                <div className="consultation-info">
                  <h3>Video Call with Rajesh Kumar</h3>
                  <p>Topic: Rice disease management</p>
                  <p>📅 Tomorrow, 2:00 PM</p>
                  <p>📍 Online</p>
                </div>
                <div className="consultation-actions">
                  <button className="action-btn primary">Join Call</button>
                  <button className="action-btn secondary">Reschedule</button>
                </div>
              </div>
              <div className="consultation-card completed">
                <div className="consultation-info">
                  <h3>Phone Consultation with Amit Singh</h3>
                  <p>Topic: Wheat irrigation techniques</p>
                  <p>📅 Yesterday, 11:00 AM</p>
                  <p>✅ Completed</p>
                </div>
                <div className="consultation-actions">
                  <button className="action-btn secondary">View Notes</button>
                </div>
              </div>
            </div>
            <button className="action-btn primary">Schedule New Consultation</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExpertDashboard;