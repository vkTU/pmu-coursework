import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { ScreenBackground } from './ScreenBackground';

type LoadingViewProps = {
  message?: string;
};

export function LoadingView({
  message = 'Зареждане на метеорологични данни...',
}: LoadingViewProps) {
  return (
    <ScreenBackground>
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>Моля, изчакайте</Text>
          <ActivityIndicator size="large" color="#2b6ee7" style={styles.loader} />
          <Text style={styles.message}>{message}</Text>
        </View>
      </View>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    width: '100%',
    maxWidth: 340,
    alignItems: 'center',
    borderRadius: 28,
    paddingVertical: 28,
    paddingHorizontal: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.78)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.58)',
    shadowColor: '#4b82bb',
    shadowOffset: {
      width: 0,
      height: 16,
    },
    shadowOpacity: 0.16,
    shadowRadius: 20,
    elevation: 8,
  },
  title: {
    fontSize: 23,
    fontWeight: '700',
    color: '#0f172a',
  },
  loader: {
    marginTop: 22,
  },
  message: {
    marginTop: 16,
    fontSize: 16,
    lineHeight: 24,
    color: '#45556d',
    textAlign: 'center',
  },
});
