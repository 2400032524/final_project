import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { questionsData, addQuestion } from '../data/questions';

const Help = () => {
  const { t, i18n } = useTranslation();
  const [question, setQuestion] = useState('');
  const [askedBy, setAskedBy] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('General');
  const [questions, setQuestions] = useState(questionsData);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (question.trim() && askedBy.trim()) {
      const newQuestion = addQuestion(question, askedBy, location, category);
      setQuestions([newQuestion, ...questions]);
      setQuestion('');
      setAskedBy('');
      setLocation('');
      setCategory('General');
    }
  };

  return (
    <div className="help">
      <h1>{t('help.title')}</h1>

      <div className="ask-question">
        <h2>{t('help.askQuestion')}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="text"
              value={askedBy}
              onChange={(e) => setAskedBy(e.target.value)}
              placeholder="Your Name"
              required
            />
          </div>
          <div className="form-group">
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Your Location (Optional)"
            />
          </div>
          <div className="form-group">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            >
              <option value="General">General</option>
              <option value="Pest Management">Pest Management</option>
              <option value="Disease Management">Disease Management</option>
              <option value="Soil Management">Soil Management</option>
              <option value="Irrigation">Irrigation</option>
              <option value="Crop Management">Crop Management</option>
            </select>
          </div>
          <div className="form-group">
            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder={t('help.questionPlaceholder')}
              rows="4"
              required
            />
          </div>
          <button type="submit">{t('help.submit')}</button>
        </form>
      </div>

      <div className="recent-questions">
        <h2>{t('help.recentQuestions')}</h2>
        <div className="questions-list">
          {questions.map(q => (
            <div key={q.id} className="question-card">
              <div className="question-header">
                <div className="question-meta">
                  <span className="asked-by">{q.askedBy}</span>
                  <span className="location">{q.location}</span>
                  <span className="date">{q.date}</span>
                </div>
                <span className={`status ${q.status}`}>{q.status}</span>
              </div>
              <div className="question-content">
                <p>{typeof q.question === 'object' ? q.question[i18n.language] || q.question.en : q.question}</p>
              </div>
              {q.answers.length > 0 && (
                <div className="answers-section">
                  <h4>{t('help.answers')}</h4>
                  {q.answers.map(answer => (
                    <div key={answer.id} className="answer">
                      <div className="answer-meta">
                        <span className="answered-by">{answer.answeredBy}</span>
                        <span className="expertise">{answer.expertise}</span>
                        <span className="date">{answer.date}</span>
                      </div>
                      <p>{typeof answer.answer === 'object' ? answer.answer[i18n.language] || answer.answer.en : answer.answer}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Help;