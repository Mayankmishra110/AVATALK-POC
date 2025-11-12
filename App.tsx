import 'react-native-gesture-handler';
import React from 'react';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {StatusBar, StyleSheet} from 'react-native';

import {RootNavigator} from './src/navigation/RootNavigator';
import {AppProviders} from './src/providers/AppProviders';
import {colors} from './src/theme/colors';

const App: React.FC = () => (
  <GestureHandlerRootView style={styles.root}>
    <AppProviders>
      <StatusBar barStyle="light-content" backgroundColor={colors.background} />
      <RootNavigator />
    </AppProviders>
  </GestureHandlerRootView>
);

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
});

export default App;

