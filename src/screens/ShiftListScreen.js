import React, { useEffect, useCallback, useState } from 'react';
import { View, Text, StyleSheet, Alert, RefreshControl } from 'react-native';
import { observer } from 'mobx-react';
import ShiftList from '../components/ShiftList';
import LoadingSpinner from '../components/LoadingSpinner';
import shiftStore from '../stores/ShiftStore';
import { getCurrentLocation } from '../utils/geolocation';
import { requestLocationPermission } from '../utils/permissions';

const ShiftListScreen = observer(({ navigation }) => {
  const [refreshing, setRefreshing] = useState(false);
  const [initialized, setInitialized] = useState(false);
  const initializeApp = useCallback(async () => {
    try {
      const hasPermission = await requestLocationPermission();

      if (!hasPermission) {
        Alert.alert(
          'Доступ к геолокации',
          'Разрешите доступ к геолокации для поиска смен поблизости в настройках устройства',
          [{ text: 'OK' }],
        );
        return;
      }

      const location = await getCurrentLocation();
      shiftStore.setUserLocation(location);
      await shiftStore.fetchShifts();
    } catch (error) {
      console.error('Initialization error:', error);
      // Используем координаты Краснодара по умолчанию
      shiftStore.setUserLocation({ latitude: 45.039268, longitude: 38.987221 });
      await shiftStore.fetchShifts();
    } finally {
      setInitialized(true);
    }
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await shiftStore.refreshShifts();
    setRefreshing(false);
  }, []);

  useEffect(() => {
    initializeApp();
  }, [initializeApp]);

  if (
    !initialized ||
    (shiftStore.isLoading && shiftStore.shifts.length === 0)
  ) {
    return <LoadingSpinner />;
  }
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Доступные смены</Text>
        <Text style={styles.subtitle}>
          {shiftStore.shifts.length} смен найдено
          {shiftStore.lastUpdated && (
            <Text style={styles.updateTime}>
              {' • ' + shiftStore.lastUpdated.toLocaleTimeString()}
            </Text>
          )}
        </Text>
      </View>

      {/* УБИРАЕМ ScrollView и используем только FlatList */}
      <ShiftList
        navigation={navigation}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      />

      {shiftStore.error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{shiftStore.error}</Text>
        </View>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: 'white',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2c3e50',
  },
  subtitle: {
    fontSize: 14,
    color: '#7f8c8d',
    marginTop: 4,
  },
  updateTime: {
    fontSize: 12,
    color: '#95a5a6',
  },
  errorContainer: {
    padding: 16,
    backgroundColor: '#fee',
    borderTopWidth: 1,
    borderTopColor: '#fcc',
  },
  errorText: {
    color: '#c33',
    textAlign: 'center',
  },
});

export default ShiftListScreen;
