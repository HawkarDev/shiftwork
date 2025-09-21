import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ShiftListScreen from '../screens/ShiftListScreen';
import ShiftDetailsScreen from '../screens/ShiftDetailsScreen';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#3498db',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen
        name="ShiftList"
        component={ShiftListScreen}
        options={{ title: 'Доступные смены' }}
      />
      <Stack.Screen
        name="ShiftDetails"
        component={ShiftDetailsScreen}
        options={{ title: 'Детали смены' }}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;
