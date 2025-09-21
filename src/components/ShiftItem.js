import React, { memo, useCallback, useState } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';

const ShiftItem = memo(({ shift, onPress }) => {
  const [imageError, setImageError] = useState(false);

  const handlePress = useCallback(() => {
    onPress(shift);
  }, [onPress, shift]);

  const handleImageError = useCallback(() => {
    setImageError(true);
  }, []);

  const formatDate = useCallback(dateString => {
    if (!dateString) return 'Дата не указана';

    const safeDateString = dateString.replace(' ', 'T');

    const date = new Date(safeDateString);
    if (isNaN(date)) return dateString; // fallback if still invalid

    return date.toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'short',
    });
  }, []);
  // Если shift undefined, возвращаем пустой компонент ДО использования хуков
  if (!shift) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Данные смены недоступны</Text>
      </View>
    );
  }
  // Безопасное получение значений с дефолтами
  const currentWorkers = shift.currentWorkers || 0;
  const planWorkers = shift.planWorkers || 1;
  const progressPercentage = Math.min(
    (currentWorkers / Math.max(planWorkers, 1)) * 100,
    100,
  );

  return (
    <TouchableOpacity style={styles.container} onPress={handlePress}>
      <View style={styles.logoContainer}>
        {imageError ? (
          <View style={[styles.logo, styles.placeholder]}>
            <Text style={styles.placeholderText}>
              {shift.companyName?.charAt(0) || 'C'}
            </Text>
          </View>
        ) : (
          <Image
            source={{ uri: shift.logo }}
            style={styles.logo}
            onError={handleImageError}
          />
        )}
      </View>

      <View style={styles.content}>
        <Text style={styles.companyName} numberOfLines={1}>
          {shift.companyName || 'Компания не указана'}
        </Text>
        <Text style={styles.address} numberOfLines={1}>
          {shift.address || 'Адрес не указан'}
        </Text>

        <View style={styles.row}>
          <Text style={styles.date}>{formatDate(shift.dateStartByCity)}</Text>
          <Text style={styles.time}>
            {shift.timeStartByCity || '09:00'} -{' '}
            {shift.timeEndByCity || '18:00'}
          </Text>
        </View>

        <Text style={styles.workType}>
          {Array.isArray(shift.workTypes)
            ? shift.workTypes.map(type => type.name).join(', ')
            : shift.workTypes || 'Тип работы не указан'}
        </Text>

        <View style={styles.footer}>
          <Text style={styles.price}>
            {(shift.priceWorker || 0).toLocaleString('ru-RU')} ₽
          </Text>
          <View style={styles.workersInfo}>
            <Text style={styles.workers}>
              {currentWorkers}/{planWorkers}
            </Text>
            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${progressPercentage}%` },
                ]}
              />
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
});

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 12,
    marginHorizontal: 16,
    marginVertical: 6,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  logoContainer: {
    marginRight: 12,
  },
  logo: {
    width: 50,
    height: 50,
    borderRadius: 8,
    backgroundColor: '#f8f9fa',
  },
  placeholder: {
    backgroundColor: '#3498db',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
  },
  content: {
    flex: 1,
  },
  companyName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 2,
  },
  address: {
    fontSize: 13,
    color: '#7f8c8d',
    marginBottom: 6,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  date: {
    fontSize: 13,
    color: '#34495e',
    fontWeight: '500',
  },
  time: {
    fontSize: 13,
    color: '#34495e',
  },
  workType: {
    fontSize: 13,
    color: '#3498db',
    fontWeight: '500',
    marginBottom: 6,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: '#27ae60',
  },
  workersInfo: {
    alignItems: 'flex-end',
  },
  workers: {
    fontSize: 12,
    color: '#7f8c8d',
    marginBottom: 2,
  },
  progressBar: {
    width: 60,
    height: 4,
    backgroundColor: '#ecf0f1',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#3498db',
    borderRadius: 2,
  },
  errorText: {
    color: '#e74c3c',
    textAlign: 'center',
  },
});

export default ShiftItem;
