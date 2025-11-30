import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Home = () => {
  const { t, i18n } = useTranslation();
  const { user } = useAuth();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  const quickStats = [
    { label: t('home.quickStats.cropsInfo'), value: "10+", icon: "🌾" },
    { label: t('home.quickStats.languagesSupported'), value: "3", icon: "🌍" },
    { label: t('home.quickStats.weatherUpdates'), value: "Real-time", icon: "🌤️" },
    { label: t('home.quickStats.expertNetwork'), value: "24/7", icon: "👥" }
  ];

  const getRoleSpecificContent = () => {
    if (!user) {
      return {
        title: t('home.welcome'),
        subtitle: t('home.empoweringFarmers'),
        description: t('home.joinCommunity'),
        primaryAction: { text: t('home.signUpNow'), link: "/signup" },
        secondaryAction: { text: t('home.exploreContent'), link: "/crops" }
      };
    }

    switch (user.role) {
      case 'admin':
        return {
          title: `${t('farmerDashboard.welcome')}, ${user.name}`,
          subtitle: t('home.adminDashboard'),
          description: t('home.managePlatform'),
          primaryAction: { text: t('home.adminPanel'), link: "/admin-dashboard" },
          secondaryAction: { text: t('home.viewReports'), link: "/admin-dashboard" }
        };
      case 'farmer':
        return {
          title: `${t('farmerDashboard.welcome')}, ${user.name}`,
          subtitle: t('home.farmManagementHub'),
          description: t('home.personalizedResources'),
          primaryAction: { text: t('home.myFarmDashboard'), link: "/farmer-dashboard" },
          secondaryAction: { text: t('home.checkWeather'), link: "/weather" }
        };
      case 'expert':
        return {
          title: `${t('farmerDashboard.welcome')}, ${user.name}`,
          subtitle: t('home.expertPortal'),
          description: t('home.shareKnowledge'),
          primaryAction: { text: t('home.expertDashboard'), link: "/expert-dashboard" },
          secondaryAction: { text: t('home.answerQuestions'), link: "/expert-dashboard" }
        };
      default:
        return {
          title: `${t('farmerDashboard.welcome')}, ${user.name}`,
          subtitle: t('home.exploreKnowledge'),
          description: t('home.learnPractices'),
          primaryAction: { text: t('home.exploreCrops'), link: "/crops" },
          secondaryAction: { text: t('home.getHelp'), link: "/help" }
        };
    }
  };

  const content = getRoleSpecificContent();

  return (
    <div className="home">
      <div className="hero">
        <div className="language-selector-home">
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
        <h1>{content.title}</h1>
        <p className="subtitle">{content.subtitle}</p>
        <p className="description">{content.description}</p>
        <div className="hero-actions">
          <Link to={content.primaryAction.link} className="cta-button primary">
            {content.primaryAction.text}
          </Link>
          <Link to={content.secondaryAction.link} className="cta-button secondary">
            {content.secondaryAction.text}
          </Link>
        </div>
      </div>

      <div className="stats-section">
        {quickStats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="features">
        <div className="feature-card">
          <div className="feature-icon">🌾</div>
          <h3>{t('home.features.cropInfo')}</h3>
          <p>{t('home.features.cropInfoDesc')}</p>
          <Link to="/crops" className="feature-link">{t('home.features.viewCrops')}</Link>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🌤️</div>
          <h3>{t('home.features.weather')}</h3>
          <p>{t('home.features.weatherDesc')}</p>
          <Link to="/weather" className="feature-link">{t('home.features.checkWeather')}</Link>
        </div>
        <div className="feature-card">
          <div className="feature-icon">👥</div>
          <h3>{t('home.features.help')}</h3>
          <p>{t('home.features.helpDesc')}</p>
          <Link to="/help" className="feature-link">{t('home.features.askExperts')}</Link>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🎤</div>
          <h3>{t('home.features.voice')}</h3>
          <p>{t('home.features.voiceDesc')}</p>
          <button className="feature-link voice-btn">{t('home.features.tryVoice')}</button>
        </div>
      </div>

      <div className="info-section">
        <h2>{t('home.tips.title')}</h2>
        <div className="tips-grid">
          <div className="tip-card">
            <h4>🌱 {t('home.tips.sustainableFarming')}</h4>
            <p>{t('home.tips.sustainableDesc')}</p>
          </div>
          <div className="tip-card">
            <h4>💧 {t('home.tips.waterConservation')}</h4>
            <p>{t('home.tips.waterDesc')}</p>
          </div>
          <div className="tip-card">
            <h4>🛡️ {t('home.tips.pestManagement')}</h4>
            <p>{t('home.tips.pestDesc')}</p>
          </div>
          <div className="tip-card">
            <h4>🌾 {t('home.tips.cropRotation')}</h4>
            <p>{t('home.tips.cropDesc')}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;