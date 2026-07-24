import React from 'react';
import { SafeAreaView, StatusBar, StyleSheet, Text, View } from 'react-native';
import { PaperProvider } from 'react-native-paper';
import { appTheme } from './theme';

function App(): React.JSX.Element {
  return (
    <PaperProvider theme={appTheme}>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="dark-content" />
        <View style={styles.container}>
          <Text style={styles.kicker}>Driver Booking Platform</Text>
          <Text style={styles.title}>Mobile scaffold ready</Text>
          <Text style={styles.subtitle}>
            This repository contains the clean baseline for navigation,
            services, state, and UI expansion.
          </Text>
        </View>
      </SafeAreaView>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F3F6FB',
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  kicker: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    color: '#52616B',
    marginBottom: 12,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#102A43',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#627D98',
    textAlign: 'center',
    lineHeight: 24,
    maxWidth: 320,
  },
});

export default App;

