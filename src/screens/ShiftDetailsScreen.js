import React from 'react';
import { View, Text, ScrollView, Image, StyleSheet } from 'react-native';
import { observer } from 'mobx-react';
import shiftStore from '../stores/ShiftStore';

const ShiftDetailsScreen = observer(() => {
  const shift = shiftStore.selectedShift;

  if (!shift) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Смена не выбрана</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {shift.logo && <Image source={{ uri: shift.logo }} style={styles.logo} />}

      <Text style={styles.title}>{shift.companyName || '-'}</Text>
      <Text style={styles.subtitle}>{shift.address || '-'}</Text>

      <Text style={styles.sectionTitle}>Время и дата</Text>
      <Text style={styles.text}>
        {shift.dateStartByCity || '-'} | {shift.timeStartByCity || '-'} -{' '}
        {shift.timeEndByCity || '-'}
      </Text>

      <Text style={styles.sectionTitle}>Работники</Text>
      <Text style={styles.text}>
        Набрано: {shift.currentWorkers ?? '-'} / {shift.planWorkers ?? '-'}
      </Text>

      <Text style={styles.sectionTitle}>Тип работы</Text>
      <Text style={styles.text}>
        {Array.isArray(shift.workTypes)
          ? shift.workTypes.map(type => type.name).join(', ')
          : '-'}
      </Text>

      <Text style={styles.sectionTitle}>Оплата</Text>
      <Text style={styles.text}>{shift.priceWorker ?? '-'} ₽</Text>

      <Text style={styles.sectionTitle}>Отзывы клиента</Text>
      <Text style={styles.text}>
        Кол-во отзывов: {shift.customerFeedbacksCount ?? '-'} | Рейтинг:{' '}
        {shift.customerRating ?? '-'} / 5
      </Text>
    </ScrollView>
  );
});

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 16, backgroundColor: '#f8f9fa' },
  logo: { width: 120, height: 120, marginBottom: 16 },
  title: { fontSize: 20, fontWeight: 'bold' },
  subtitle: { fontSize: 16, marginBottom: 12 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginTop: 12 },
  text: { fontSize: 14, marginBottom: 4 },
  errorText: { fontSize: 16, color: '#e74c3c', textAlign: 'center' },
});

export default ShiftDetailsScreen;
