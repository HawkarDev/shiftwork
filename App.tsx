// import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
// import { SafeAreaProvider } from 'react-native-safe-area-context';
// import ShiftListScreen from './src/screens/ShiftDetailsScreen.js';
// function App() {
//   const isDarkMode = useColorScheme() === 'dark';

//   return (
//     <SafeAreaProvider>
//       <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
//       <AppContent />
//     </SafeAreaProvider>
//   );
// }

// function AppContent() {
//   return (
//     <View style={styles.container}>
//       <ShiftListScreen />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   text: {
//     textAlign: 'center',
//     fontSize: 20,
//   },
// });

// export default App;

// import React from 'react';
// import { enableScreens } from 'react-native-screens';
// import AppNavigator from './src/navigation/AppNavigator';
// import { SafeAreaProvider } from 'react-native-safe-area-context';

// enableScreens();

// const App = () => {
//   return (
//     <SafeAreaProvider>
//       <AppNavigator />
//     </SafeAreaProvider>
//   );
// };

// export default App;

import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;
