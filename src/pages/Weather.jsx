import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import axios from 'axios';

const getCropRecommendations = (temperature, rainfall, month) => {
  const temp = parseFloat(temperature);
  const rain = parseFloat(rainfall.split(' ')[0]); // Extract number from rainfall string

  const recommendations = [];

  // Rice - High rainfall, warm temperature
  if (rain > 100 && temp >= 20 && temp <= 35 && (month >= 6 && month <= 10)) {
    recommendations.push('rice');
  }

  // Wheat - Moderate rainfall, cooler temperature
  if (rain >= 50 && rain <= 75 && temp >= 15 && temp <= 25 && (month >= 11 || month <= 3)) {
    recommendations.push('wheat');
  }

  // Cotton - Moderate rainfall, warm temperature
  if (rain >= 50 && rain <= 100 && temp >= 25 && temp <= 35 && (month >= 5 && month <= 10)) {
    recommendations.push('cotton');
  }

  // Tomato - Year-round in suitable conditions
  if (temp >= 20 && temp <= 25) {
    recommendations.push('tomato');
  }

  // Sugarcane - High rainfall, warm temperature
  if (rain >= 75 && temp >= 20 && temp <= 35) {
    recommendations.push('sugarcane');
  }

  // Maize - Moderate rainfall, warm temperature
  if (rain >= 50 && rain <= 100 && temp >= 20 && temp <= 30 && (month >= 6 && month <= 9)) {
    recommendations.push('maize');
  }

  // Potato - Moderate rainfall, cooler temperature
  if (rain >= 50 && rain <= 75 && temp >= 15 && temp <= 20 && (month >= 10 || month <= 2)) {
    recommendations.push('potato');
  }

  // Soybean - Moderate rainfall, warm temperature
  if (rain >= 60 && rain <= 100 && temp >= 20 && temp <= 30 && (month >= 6 && month <= 9)) {
    recommendations.push('soybean');
  }

  // Banana - High rainfall, warm temperature
  if (rain >= 150 && temp >= 25 && temp <= 30) {
    recommendations.push('banana');
  }

  // Mango - Moderate rainfall, warm temperature
  if (rain >= 75 && temp >= 24 && temp <= 30) {
    recommendations.push('mango');
  }

  return recommendations.slice(0, 5); // Return top 5 recommendations
};

const Weather = () => {
  const { t } = useTranslation();
  const [weatherData, setWeatherData] = useState({});
  const [loading, setLoading] = useState(true);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [customLocation, setCustomLocation] = useState('');
  const [customWeather, setCustomWeather] = useState(null);
  const [customLoading, setCustomLoading] = useState(false);
  const [customError, setCustomError] = useState('');

  // Major agricultural locations in India with their weather data
  const agriculturalLocations = [
    { name: 'Hyderabad', state: 'Telangana', crops: ['Rice', 'Cotton', 'Maize'] },
    { name: 'Mumbai', state: 'Maharashtra', crops: ['Rice', 'Sugarcane', 'Cotton'] },
    { name: 'Delhi', state: 'Delhi', crops: ['Wheat', 'Rice', 'Maize'] },
    { name: 'Chennai', state: 'Tamil Nadu', crops: ['Rice', 'Sugarcane', 'Cotton'] },
    { name: 'Kolkata', state: 'West Bengal', crops: ['Rice', 'Jute', 'Sugarcane'] },
    { name: 'Ahmedabad', state: 'Gujarat', crops: ['Cotton', 'Groundnut', 'Wheat'] },
    { name: 'Bangalore', state: 'Karnataka', crops: ['Rice', 'Ragi', 'Sugarcane'] },
    { name: 'Jaipur', state: 'Rajasthan', crops: ['Wheat', 'Barley', 'Mustard'] },
    { name: 'Lucknow', state: 'Uttar Pradesh', crops: ['Wheat', 'Rice', 'Sugarcane'] },
    { name: 'Patna', state: 'Bihar', crops: ['Rice', 'Wheat', 'Maize'] },
    { name: 'Bhopal', state: 'Madhya Pradesh', crops: ['Wheat', 'Soybean', 'Cotton'] },
    { name: 'Chandigarh', state: 'Punjab', crops: ['Wheat', 'Rice', 'Cotton'] }
  ];

  // Mock weather data for each location (in real app, this would come from API)
  const generateMockWeather = (locationName, baseTemp = 28) => {
    const tempVariation = Math.random() * 10 - 5; // -5 to +5 variation
    const conditions = ['Clear', 'Clouds', 'Rain', 'Sunny', 'Partly Cloudy'];
    const randomCondition = conditions[Math.floor(Math.random() * conditions.length)];

    return {
      name: locationName,
      main: {
        temp: Math.round(baseTemp + tempVariation),
        humidity: Math.floor(Math.random() * 40) + 40, // 40-80%
        pressure: Math.floor(Math.random() * 20) + 1000 // 1000-1020 hPa
      },
      weather: [{
        main: randomCondition,
        description: randomCondition.toLowerCase(),
        icon: "01d"
      }],
      wind: {
        speed: Math.round((Math.random() * 5 + 1) * 10) / 10 // 1-6 m/s
      }
    };
  };

  useEffect(() => {
    fetchAllWeatherData();
  }, []);

  const fetchAllWeatherData = async () => {
    try {
      setLoading(true);

      // Simulate API calls for all locations
      const weatherPromises = agriculturalLocations.map(async (location) => {
        // In real app, this would be actual API calls
        await new Promise(resolve => setTimeout(resolve, Math.random() * 1000 + 500));
        return {
          location: location.name,
          weather: generateMockWeather(location.name),
          crops: location.crops,
          state: location.state
        };
      });

      const results = await Promise.all(weatherPromises);
      const weatherMap = {};
      results.forEach(result => {
        weatherMap[result.location] = result;
      });

      setWeatherData(weatherMap);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching weather data:', error);
      setLoading(false);
    }
  };

  const fetchCustomLocationWeather = async () => {
    if (!customLocation.trim()) {
      setCustomError('Please enter a location');
      return;
    }

    try {
      setCustomLoading(true);
      setCustomError('');

      // In real app, this would call the weather API
      // For demo, we'll generate mock weather for the custom location
      await new Promise(resolve => setTimeout(resolve, 1000));

      const mockCustomWeather = {
        name: customLocation,
        main: {
          temp: Math.round(20 + Math.random() * 15), // 20-35°C
          humidity: Math.floor(40 + Math.random() * 40), // 40-80%
          pressure: Math.floor(1000 + Math.random() * 20) // 1000-1020 hPa
        },
        weather: [{
          main: ['Clear', 'Clouds', 'Rain', 'Sunny'][Math.floor(Math.random() * 4)],
          description: 'Current conditions',
          icon: "01d"
        }],
        wind: {
          speed: Math.round((1 + Math.random() * 4) * 10) / 10 // 1-5 m/s
        }
      };

      setCustomWeather(mockCustomWeather);
      setCustomLoading(false);
    } catch (error) {
      console.error('Error fetching custom location weather:', error);
      setCustomError('Unable to fetch weather for this location');
      setCustomLoading(false);
    }
  };

  const getWeatherIcon = (condition) => {
    const icons = {
      'Clear': '☀️',
      'Sunny': '☀️',
      'Partly Cloudy': '⛅',
      'Cloudy': '☁️',
      'Rainy': '🌧️',
      'Thunderstorm': '⛈️',
      'Snow': '❄️'
    };
    return icons[condition] || '🌤️';
  };

  const getCropIcon = (cropKey) => {
    const icons = {
      'rice': '🌾',
      'wheat': '🌾',
      'cotton': '🌱',
      'tomato': '🍅',
      'sugarcane': '🌿',
      'maize': '🌽',
      'potato': '🥔',
      'soybean': '🫘',
      'banana': '🍌',
      'mango': '🥭'
    };
    return icons[cropKey] || '🌱';
  };

  return (
    <div className="weather">
      <h1>Agricultural Weather Across India</h1>

      <div className="api-note">
        <p><strong>Note:</strong> This demo uses mock weather data for major agricultural regions. To get real weather data, sign up at <a href="https://openweathermap.org/api" target="_blank" rel="noopener noreferrer">OpenWeatherMap</a> and add your API key to the code.</p>
      </div>

      {/* Custom Location Search */}
      <div className="custom-location-search">
        <h2>Check Weather for Your Area</h2>
        <div className="search-input-group">
          <input
            type="text"
            value={customLocation}
            onChange={(e) => setCustomLocation(e.target.value)}
            placeholder="Enter your city or village name..."
            className="location-input"
          />
          <button
            onClick={fetchCustomLocationWeather}
            disabled={customLoading}
            className="search-btn"
          >
            {customLoading ? 'Searching...' : 'Get Weather'}
          </button>
        </div>
        {customError && <p className="error-message">{customError}</p>}
      </div>

      {/* Custom Location Weather Display */}
      {customWeather && (
        <div className="custom-weather-display">
          <h3>Weather for {customWeather.name}</h3>
          <div className="custom-weather-card">
            <div className="weather-main">
              <div className="weather-icon">{getWeatherIcon(customWeather.weather[0].main)}</div>
              <div className="temp-info">
                <div className="temp">{Math.round(customWeather.main.temp)}°C</div>
                <p className="condition">{customWeather.weather[0].description}</p>
              </div>
            </div>
            <div className="weather-details">
              <div className="detail-item">
                <span className="label">Humidity:</span>
                <span className="value">{customWeather.main.humidity}%</span>
              </div>
              <div className="detail-item">
                <span className="label">Wind Speed:</span>
                <span className="value">{customWeather.wind.speed} m/s</span>
              </div>
              <div className="detail-item">
                <span className="label">Pressure:</span>
                <span className="value">{customWeather.main.pressure} hPa</span>
              </div>
            </div>

            <div className="crop-recommendations">
              <h4>Recommended Crops for Your Area:</h4>
              <div className="recommendations-list">
                {getCropRecommendations(
                  customWeather.main.temp,
                  '100 cm annually',
                  new Date().getMonth() + 1
                ).map((cropKey, index) => {
                  const cropInfo = t(`crops.${cropKey}`, { returnObjects: true });
                  return (
                    <div key={index} className="recommended-crop">
                      <div className="crop-icon">{getCropIcon(cropKey)}</div>
                      <div className="crop-details">
                        <span className="crop-name">{cropInfo.name}</span>
                        <span className="crop-season">{cropInfo.growingSeason}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="section-divider">
        <h2>Major Agricultural Regions</h2>
      </div>

      {loading ? (
        <div className="loading">
          <p>Loading weather data for agricultural regions...</p>
        </div>
      ) : (
        <div className="weather-locations">
          <div className="locations-grid">
            {Object.entries(weatherData).map(([locationName, locationData]) => (
              <div
                key={locationName}
                className={`location-card ${selectedLocation === locationName ? 'selected' : ''}`}
                onClick={() => setSelectedLocation(selectedLocation === locationName ? null : locationName)}
              >
                <div className="location-header">
                  <h3>{locationName}</h3>
                  <span className="state">{locationData.state}</span>
                </div>

                <div className="weather-main">
                  <div className="weather-icon">
                    {getWeatherIcon(locationData.weather.weather[0].main)}
                  </div>
                  <div className="temp-info">
                    <div className="temp">{Math.round(locationData.weather.main.temp)}°C</div>
                    <p className="condition">{locationData.weather.weather[0].description}</p>
                  </div>
                </div>

                <div className="weather-details">
                  <div className="detail-item">
                    <span className="label">Humidity:</span>
                    <span className="value">{locationData.weather.main.humidity}%</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Wind:</span>
                    <span className="value">{locationData.weather.wind.speed} m/s</span>
                  </div>
                </div>

                <div className="crops-info">
                  <h4>Major Crops:</h4>
                  <div className="crops-list">
                    {locationData.crops.map((crop, index) => (
                      <span key={index} className="crop-tag">{crop}</span>
                    ))}
                  </div>
                </div>

                {selectedLocation === locationName && (
                  <div className="crop-recommendations">
                    <h4>Recommended Crops:</h4>
                    <div className="recommendations-list">
                      {getCropRecommendations(
                        locationData.weather.main.temp,
                        '100 cm annually',
                        new Date().getMonth() + 1
                      ).map((cropKey, index) => {
                        const cropInfo = t(`crops.${cropKey}`, { returnObjects: true });
                        return (
                          <div key={index} className="recommended-crop">
                            <div className="crop-icon">{getCropIcon(cropKey)}</div>
                            <div className="crop-details">
                              <span className="crop-name">{cropInfo.name}</span>
                              <span className="crop-season">{cropInfo.growingSeason}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="weather-summary">
            <h3>Weather Summary</h3>
            <div className="summary-stats">
              <div className="summary-item">
                <span className="label">Locations Covered:</span>
                <span className="value">{Object.keys(weatherData).length}</span>
              </div>
              <div className="summary-item">
                <span className="label">Average Temperature:</span>
                <span className="value">
                  {Math.round(
                    Object.values(weatherData).reduce((sum, loc) => sum + loc.weather.main.temp, 0) /
                    Object.keys(weatherData).length
                  )}°C
                </span>
              </div>
              <div className="summary-item">
                <span className="label">Regions with Rain:</span>
                <span className="value">
                  {Object.values(weatherData).filter(loc =>
                    loc.weather.weather[0].main.toLowerCase().includes('rain')
                  ).length}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      <button onClick={fetchAllWeatherData} className="refresh-btn">
        Refresh Weather Data
      </button>
    </div>
  );
};

export default Weather;