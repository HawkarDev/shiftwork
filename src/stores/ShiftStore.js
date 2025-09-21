import { makeAutoObservable, runInAction } from 'mobx';
import ShiftService from '../services/ShiftService';

class ShiftStore {
  shifts = [];
  selectedShift = null;
  userLocation = null;
  isLoading = false;
  error = null;
  lastUpdated = null;

  constructor() {
    makeAutoObservable(this);
  }

  // Устанавливаем локацию пользователя
  setUserLocation(location) {
    this.userLocation = location;
  }

  // Загрузка смен с API
  async fetchShifts() {
    if (!this.userLocation) {
      runInAction(() => {
        this.error = 'Локация не доступна';
        this.isLoading = false;
      });
      return;
    }

    // Не загружаем повторно если уже загружается
    if (this.isLoading) return;

    runInAction(() => {
      this.isLoading = true;
      this.error = null;
    });

    try {
      const { latitude, longitude } = this.userLocation;
      const shifts = await ShiftService.getShifts(latitude, longitude);

      runInAction(() => {
        this.shifts = this._normalizeShiftsData(shifts);
        this.error = null;
        this.lastUpdated = new Date();
        this.isLoading = false;
      });
    } catch (error) {
      runInAction(() => {
        this.error = error.message || 'Ошибка загрузки смен';
        this.shifts = this._getFallbackData();
        this.isLoading = false;
      });
    }
  }

  // Нормализация данных смены для единообразия
  _normalizeShiftsData(shifts) {
    if (!shifts || !Array.isArray(shifts)) {
      console.warn('Invalid shifts data format');
      return this._getFallbackData();
    }

    // Фильтруем невалидные элементы
    const validShifts = shifts.filter(
      shift => shift && typeof shift === 'object',
    );

    if (validShifts.length === 0) {
      console.warn('No valid shifts found, using fallback data');
      return this._getFallbackData();
    }

    return validShifts.map(shift => ({
      id: shift.id || Math.random(),
      logo:
        shift.logo ||
        shift.image ||
        'https://placehold.co/100x100/3498db/white?text=Company',
      companyName:
        shift.companyName ||
        shift.company_name ||
        shift.employer ||
        'Компания не указана',
      address: shift.address || shift.location || 'Адрес не указан',
      dateStartByCity:
        shift.dateStartByCity ||
        shift.date_start ||
        shift.start_date ||
        '2023-12-15',
      timeStartByCity: shift.timeStartByCity || shift.time_start || '09:00',
      timeEndByCity: shift.timeEndByCity || shift.time_end || '18:00',
      currentWorkers: this._getSafeNumber(
        shift.currentWorkers,
        shift.current_workers,
        0,
      ),
      planWorkers: this._getSafeNumber(
        shift.planWorkers,
        shift.plan_workers,
        1,
      ),
      workTypes:
        shift.workTypes ||
        shift.work_types ||
        shift.position ||
        'Тип работы не указан',
      priceWorker: this._getSafeNumber(
        shift.priceWorker,
        shift.price,
        shift.salary,
        0,
      ),
      customerFeedbacksCount: this._getSafeNumber(
        shift.customerFeedbacksCount,
        shift.feedbacks_count,
        0,
      ),
      customerRating: this._getSafeNumber(
        shift.customerRating,
        shift.rating,
        0,
      ),
    }));
  }

  // Безопасное получение числового значения
  _getSafeNumber(...values) {
    for (const value of values) {
      if (value !== undefined && value !== null && !isNaN(value)) {
        return Number(value);
      }
    }
    return values[values.length - 1]; // возвращаем последнее значение (дефолт)
  }

  // Fallback данные
  _getFallbackData() {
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
      {
        id: 3,
        logo: 'https://placehold.co/100x100/2ecc71/white?text=Склад',
        companyName: 'Складской комплекс "Логистик"',
        address: 'ул. Складская, д. 5, Краснодар',
        dateStartByCity: '2023-12-17',
        timeStartByCity: '08:00',
        timeEndByCity: '17:00',
        currentWorkers: 4,
        planWorkers: 6,
        workTypes: 'Грузчик',
        priceWorker: 3000,
        customerFeedbacksCount: 22,
        customerRating: 4.9,
      },
    ];
  }

  // Выбор смены для детального просмотра
  selectShift(shift) {
    if (shift && typeof shift === 'object') {
      this.selectedShift = shift;
    } else {
      console.warn('Attempted to select invalid shift:', shift);
      this.selectedShift = null;
    }
  }

  // Очистка выбранной смены
  clearSelectedShift() {
    this.selectedShift = null;
  }

  // Обновление данных
  async refreshShifts() {
    if (this.userLocation) {
      await this.fetchShifts();
    }
  }

  // Получение смены по ID
  getShiftById(id) {
    return this.shifts.find(shift => shift && shift.id === id);
  }

  // Сброс состояния
  reset() {
    runInAction(() => {
      this.shifts = [];
      this.selectedShift = null;
      this.userLocation = null;
      this.isLoading = false;
      this.error = null;
      this.lastUpdated = null;
    });
  }
}

// Создаем singleton instance
export default new ShiftStore();
