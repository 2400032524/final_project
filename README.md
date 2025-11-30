# AgriGo - Agriculture Awareness Platform

A comprehensive React-based web application designed to empower farmers with modern technology and information. Built with Vite, React, and modern web technologies to provide an accessible platform for agricultural knowledge and community support.

## 🌾 Features

### Core Functionality
- **Comprehensive Crop Database**: Detailed information about 10+ major crops including growing conditions, best practices, and disease management
- **Interactive Q&A System**: Farmers can ask questions and receive answers from agricultural experts
- **Real-time Weather Updates**: Weather forecasts and current conditions (with API integration ready)
- **Voice Assistance**: Hands-free navigation and information access using speech recognition
- **Multi-language Support**: Available in English, Hindi, and Telugu for better accessibility

### User Experience
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Intuitive Navigation**: Clean, easy-to-use interface with voice-guided assistance
- **Search & Filter**: Advanced search functionality for crop information
- **Offline-Capable**: Core features work without internet connectivity

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd agri_go
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5175](http://localhost:5175) in your browser

### Build for Production

```bash
npm run build
```

## 🛠️ Technology Stack

- **Frontend**: React 19, Vite
- **Routing**: React Router DOM
- **Styling**: CSS3 with modern design principles
- **Internationalization**: React i18next
- **HTTP Client**: Axios
- **Voice Features**: Web Speech API
- **Build Tool**: Vite with Rolldown

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navigation.jsx   # Main navigation bar
│   └── VoiceAssistant.jsx # Voice interaction component
├── pages/              # Main application pages
│   ├── Home.jsx        # Landing page
│   ├── Crops.jsx       # Crop information page
│   ├── Help.jsx        # Q&A forum
│   └── Weather.jsx     # Weather information
├── data/               # Static data files
│   ├── crops.js        # Crop information database
│   └── questions.js    # Q&A data
├── locales/            # Translation files
│   ├── en.json         # English translations
│   ├── hi.json         # Hindi translations
│   └── te.json         # Telugu translations
├── utils/              # Utility functions
│   └── i18n.js         # Internationalization setup
└── App.jsx             # Main application component
```

## 🌍 Multi-language Support

The application supports three languages:
- **English (EN)**: Default language
- **हिंदी (HI)**: Hindi language support
- **తెలుగు (TE)**: Telugu language support

Language switching is available in the navigation bar.

## 🎤 Voice Assistance

Voice commands supported:
- "Go to crops" / "Show crops"
- "Weather" / "Show weather"
- "Help" / "Ask question"
- "Go home" / "Home page"

## 📊 Weather Integration

Weather data uses mock data for demonstration. To enable real weather data:

1. Sign up at [OpenWeatherMap](https://openweathermap.org/api)
2. Get your API key
3. Replace `YOUR_API_KEY` in `src/pages/Weather.jsx` with your actual key

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Built for farmers and agricultural communities
- Designed to bridge the digital divide in rural areas
- Inspired by the need for accessible agricultural information

## 📞 Support

For questions or support, please use the Help section within the application or contact the development team.
