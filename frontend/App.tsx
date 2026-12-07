import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AppErrorBoundary } from './src/exceptions/handlers';
import { DatabaseProvider } from './src/providers/DatabaseProvider';
import { AppNavigator } from './src/routes';

export default function App(): React.ReactElement {
  return (
    <SafeAreaProvider>
      <AppErrorBoundary>
        <DatabaseProvider>
          <StatusBar style="dark" />
          <AppNavigator />
        </DatabaseProvider>
      </AppErrorBoundary>
    </SafeAreaProvider>
  );
}
