import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { cropTypes } from '../data/crops';

const Crops = () => {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('');

  // Get crop data from translations
  const cropsData = [
    { id: 1, nameKey: 'rice', type: 'grains', image: '🌾' },
    { id: 2, nameKey: 'wheat', type: 'grains', image: '🌾' },
    { id: 3, nameKey: 'cotton', type: 'fibers', image: '🌱' },
    { id: 4, nameKey: 'tomato', type: 'vegetables', image: '🍅' },
    { id: 5, nameKey: 'sugarcane', type: 'sugars', image: '🌿' },
    { id: 6, nameKey: 'maize', type: 'grains', image: '🌽' },
    { id: 7, nameKey: 'potato', type: 'vegetables', image: '🥔' },
    { id: 8, nameKey: 'soybean', type: 'pulses', image: '🫘' },
    { id: 9, nameKey: 'banana', type: 'fruits', image: '🍌' },
    { id: 10, nameKey: 'mango', type: 'fruits', image: '🥭' }
  ];

  const filteredCrops = useMemo(() => {
    return cropsData.filter(crop => {
      const cropInfo = t(`crops.${crop.nameKey}`, { returnObjects: true });
      const matchesSearch = cropInfo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           cropInfo.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = selectedType === '' || crop.type === selectedType;
      return matchesSearch && matchesType;
    });
  }, [searchTerm, selectedType, t]);

  return (
    <div className="crops">
      <h1>{t('crops.title')}</h1>
      <div className="search-section">
        <input
          type="text"
          placeholder={t('crops.search')}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value)}
        >
          {cropTypes.map(type => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>
      </div>

      <div className="crops-grid">
        {filteredCrops.length > 0 ? (
          filteredCrops.map(crop => {
            const cropInfo = t(`crops.${crop.nameKey}`, { returnObjects: true });
            return (
              <div key={crop.id} className="crop-card">
                <div className="crop-header">
                  <div className="crop-icon">{crop.image}</div>
                  <h3>{cropInfo.name}</h3>
                  <span className="crop-type">{crop.type}</span>
                </div>

                <div className="crop-info">
                  <p className="description">{cropInfo.description}</p>

                  <div className="crop-details">
                    <div className="detail-item">
                      <strong>Growing Season:</strong> {cropInfo.growingSeason}
                    </div>
                    <div className="detail-item">
                      <strong>Soil Type:</strong> {cropInfo.soilType}
                    </div>
                    <div className="detail-item">
                      <strong>Water Requirement:</strong> {cropInfo.waterRequirement}
                    </div>
                    <div className="detail-item">
                      <strong>Temperature:</strong> {cropInfo.temperature}
                    </div>
                    <div className="detail-item">
                      <strong>Rainfall:</strong> {cropInfo.rainfall}
                    </div>
                    <div className="detail-item">
                      <strong>Expected Yield:</strong> {cropInfo.yield}
                    </div>
                  </div>

                  <div className="best-practices">
                    <h4>Best Practices:</h4>
                    <ul>
                      {cropInfo.bestPractices.map((practice, index) => (
                        <li key={index}>{practice}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="diseases">
                    <h4>Common Diseases:</h4>
                    <ul>
                      {cropInfo.diseases.map((disease, index) => (
                        <li key={index}>{disease}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <p>{t('crops.noResults')}</p>
        )}
      </div>
    </div>
  );
};

export default Crops;