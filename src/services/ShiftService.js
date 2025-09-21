import axios from 'axios';

const API_BASE_URL = 'https://mobile.handswork.pro/api';
const API_TIMEOUT = 15000;

class ShiftService {
  static async getShifts(latitude, longitude) {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/shifts/map-list-unauthorized`,
        {
          params: { latitude, longitude },
          timeout: API_TIMEOUT,
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
        },
      );
      const data = this._processApiResponse(response);

      return data.length > 0 ? data : this._getFallbackData();
    } catch (error) {
      console.error('API Error:', error);
      return this._getFallbackData();
    }
  }

  static _processApiResponse(response) {
    if (!response.data) {
      throw new Error('Пустой ответ от сервера');
    }

    // Обрабатываем различные форматы ответа
    if (Array.isArray(response.data)) {
      return response.data;
    } else if (response.data.data && Array.isArray(response.data.data)) {
      return response.data.data;
    } else if (response.data.shifts && Array.isArray(response.data.shifts)) {
      return response.data.shifts;
    } else {
      throw new Error('Неверный формат данных от сервера');
    }
  }

  static _getFallbackData() {
    // Fallback данные согласно требованиям
    return [
      {
        id: 1,
        logo: 'https://placehold.co/100x100/3498db/white?text=Ресторан',
        companyName: 'Ресторан "Вкусно и Точка"',
        address: 'ул. Примерная, д. 10, Краснодар',
        dateStartByCity: '2023-12-15',
        timeStartByCity: '09:00',
        timeEndByCity: '18:00',
        currentWorkers: 3,
        planWorkers: 5,
        workTypes: 'Официант',
        priceWorker: 2500,
        customerFeedbacksCount: 15,
        customerRating: 4.7,
      },
      {
        id: 2,
        logo: 'https://placehold.co/100x100/e74c3c/white?text=Магазин',
        companyName: 'Магазин "Пятерочка"',
        address: 'пр. Тестовый, д. 25, Краснодар',
        dateStartByCity: '2023-12-16',
        timeStartByCity: '10:00',
        timeEndByCity: '19:00',
        currentWorkers: 2,
        planWorkers: 4,
        workTypes: 'Кассир-консультант',
        priceWorker: 2000,
        customerFeedbacksCount: 8,
        customerRating: 4.3,
      },
    ];
  }
}

export default ShiftService;
