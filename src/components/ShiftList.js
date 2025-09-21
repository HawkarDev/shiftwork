import React from 'react';
import { FlatList, View, Text, StyleSheet } from 'react-native';
import { observer } from 'mobx-react';
import ShiftItem from './ShiftItem';
import LoadingSpinner from './LoadingSpinner';
import shiftStore from '../stores/ShiftStore';

const ShiftList = observer(({ navigation, refreshControl }) => {
  const renderShiftItem = ({ item }) => {
    // Проверяем что item существует
    if (!item) {
      return (
        <View style={styles.emptyItem}>
          <Text>Неверные данные смены</Text>
        </View>
      );
    }

    return (
      <ShiftItem
        shift={item}
        onPress={selectedShift => {
          shiftStore.selectShift(selectedShift);
          navigation.navigate('ShiftDetails');
        }}
      />
    );
  };

  if (shiftStore.isLoading) {
    return <LoadingSpinner />;
  }

  if (!shiftStore.shifts.length) {
    return (
      <View style={styles.centered}>
        <Text>Нет доступных смен в вашем районе</Text>
      </View>
    );
  }

  if (shiftStore.error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{shiftStore.error}</Text>
      </View>
    );
  }

  if (!shiftStore.shifts || !shiftStore.shifts.length) {
    return (
      <View style={styles.centered}>
        <Text>Нет доступных смен в вашем районе</Text>
      </View>
    );
  }

  // Фильтруем невалидные данные
  const validShifts = shiftStore.shifts.filter(
    shift => shift && typeof shift === 'object',
  );

  return (
    <FlatList
      data={validShifts}
      renderItem={renderShiftItem}
      keyExtractor={item => item?.id?.toString() || Math.random().toString()}
      contentContainerStyle={styles.list}
      refreshControl={refreshControl}
      ListHeaderComponent={() => (
        <View style={styles.listHeader}>
          <Text style={styles.listHeaderText}>
            Список доступных смен ({validShifts.length})
          </Text>
        </View>
      )}
      ListEmptyComponent={() => (
        <View style={styles.emptyList}>
          <Text>Нет доступных смен</Text>
        </View>
      )}
    />
  );
});

const styles = StyleSheet.create({
  list: {
    paddingVertical: 8,
    flexGrow: 1,
  },
  listHeader: {
    padding: 16,
    backgroundColor: '#f8f9fa',
  },
  listHeaderText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#7f8c8d',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    color: '#e74c3c',
    textAlign: 'center',
    marginBottom: 10,
  },
  emptyItem: {
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 6,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    alignItems: 'center',
  },
  emptyList: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
});

export default ShiftList;
