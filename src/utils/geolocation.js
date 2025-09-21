import Geolocation from '@react-native-community/geolocation';

export const getCurrentLocation = () => {
  return new Promise((resolve, reject) => {
    Geolocation.getCurrentPosition(
      position => {
        const { latitude, longitude, accuracy } = position.coords;
        if (accuracy > 100) {
          console.warn('Низкая точность геолокации:', accuracy);
        }
        resolve({ latitude, longitude });
      },
      error => {
        console.warn('Геолокация недоступна, используем Краснодар:', error);
        resolve({ latitude: 45.039268, longitude: 38.987221 });
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000,
      },
    );
  });
};
