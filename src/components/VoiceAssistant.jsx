import { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';

const VoiceAssistant = ({ onCommand }) => {
  const { t } = useTranslation();
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isSupported, setIsSupported] = useState(false);
  const recognitionRef = useRef(null);
  const synthRef = useRef(null);

  useEffect(() => {
    // Check if speech recognition is supported
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const SpeechSynthesis = window.speechSynthesis;

    if (SpeechRecognition) {
      setIsSupported(true);
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US'; // Default to English, can be changed based on selected language

      recognitionRef.current.onstart = () => {
        setIsListening(true);
      };

      recognitionRef.current.onresult = (event) => {
        const speechResult = event.results[0][0].transcript;
        setTranscript(speechResult);
        handleVoiceCommand(speechResult);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
        speak('Sorry, I could not understand that. Please try again.');
      };
    }

    if (SpeechSynthesis) {
      synthRef.current = SpeechSynthesis;
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  const speak = (text) => {
    if (synthRef.current) {
      const utterance = new SpeechSynthesisUtterance(text);
      synthRef.current.speak(utterance);
    }
  };

  const handleVoiceCommand = (command) => {
    const lowerCommand = command.toLowerCase();

    // Basic command processing
    if (lowerCommand.includes('crop') || lowerCommand.includes('crops')) {
      speak('Navigating to crops page');
      onCommand('crops');
    } else if (lowerCommand.includes('weather') || lowerCommand.includes('forecast')) {
      speak('Showing weather information');
      onCommand('weather');
    } else if (lowerCommand.includes('help') || lowerCommand.includes('question')) {
      speak('Opening help section');
      onCommand('help');
    } else if (lowerCommand.includes('home')) {
      speak('Going to home page');
      onCommand('home');
    } else {
      speak('I can help you with crops, weather, or asking questions. What would you like to know?');
    }
  };

  const startListening = () => {
    if (recognitionRef.current && !isListening) {
      setTranscript('');
      recognitionRef.current.start();
      speak('Listening... Please speak your command.');
    }
  };

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
    }
  };

  if (!isSupported) {
    return (
      <div className="voice-assistant">
        <p>Voice assistance is not supported in this browser.</p>
      </div>
    );
  }

  return (
    <div className="voice-assistant">
      <div className="voice-controls">
        {!isListening ? (
          <button
            className="voice-btn start"
            onClick={startListening}
            title={t('voice.start')}
          >
            🎤 {t('voice.start')}
          </button>
        ) : (
          <button
            className="voice-btn stop"
            onClick={stopListening}
            title={t('voice.stop')}
          >
            ⏹️ {t('voice.stop')}
          </button>
        )}
      </div>

      {isListening && (
        <div className="listening-indicator">
          <div className="pulse"></div>
          <p>{t('voice.listening')}</p>
        </div>
      )}

      {transcript && (
        <div className="transcript">
          <p><strong>{t('voice.speak')}:</strong> {transcript}</p>
        </div>
      )}
    </div>
  );
};

export default VoiceAssistant;