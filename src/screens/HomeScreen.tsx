import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { ErrorView } from '../components/ErrorView';
import { LoadingView } from '../components/LoadingView';
import { ScreenBackground } from '../components/ScreenBackground';
import { WeatherCard } from '../components/WeatherCard';
import { SOFIA_CITY } from '../data/cities';
import { useWeather } from '../hooks/useWeather';
import { HomeScreenProps } from '../navigation/types';

export function HomeScreen({ navigation }: HomeScreenProps) {
  const { weather, isLoading, isRefreshing, error, refresh } = useWeather(SOFIA_CITY);

  if (isLoading && !weather) {
    return <LoadingView />;
  }

  if (error && !weather) {
    return <ErrorView message={error} onRetry={() => void refresh()} />;
  }

  return (
    <ScreenBackground>
      <ScrollView contentContainerStyle={styles.content} style={styles.screen}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>Днешна прогноза</Text>
          <Text style={styles.title}>Прогноза за времето</Text>
          <Text style={styles.subtitle}>
            Началният екран показва текущото време в София с чиста и лесна за
            демонстрация визия.
          </Text>
        </View>

        {weather ? <WeatherCard weather={weather} /> : null}

        {error ? (
          <View style={styles.inlineErrorCard}>
            <Text style={styles.inlineError}>{error}</Text>
          </View>
        ) : null}

        <Pressable onPress={() => void refresh()} style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>
            {isRefreshing ? 'Обновяване...' : 'Обнови данните'}
          </Text>
        </Pressable>

        <View style={styles.quickActionsCard}>
          <Text style={styles.quickActionsTitle}>Бърз достъп</Text>
          <View style={styles.secondaryButtons}>
            <Pressable onPress={() => navigation.navigate('Cities')} style={styles.secondaryButton}>
              <Text style={styles.secondaryButtonLabel}>Градове</Text>
              <Text style={styles.secondaryButtonText}>Избери друг град</Text>
            </Pressable>

            <Pressable onPress={() => navigation.navigate('About')} style={styles.secondaryButton}>
              <Text style={styles.secondaryButtonLabel}>За приложението</Text>
              <Text style={styles.secondaryButtonText}>Информация за проекта</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  content: {
    padding: 20,
    paddingTop: 22,
    paddingBottom: 32,
    gap: 20,
  },
  header: {
    gap: 10,
  },
  eyebrow: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: '#eaf6ff',
  },
  title: {
    fontSize: 34,
    fontWeight: '800',
    color: '#ffffff',
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 24,
    color: '#e7f3ff',
    maxWidth: 320,
  },
  inlineErrorCard: {
    borderRadius: 20,
    padding: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.78)',
  },
  inlineError: {
    fontSize: 15,
    lineHeight: 22,
    color: '#b91c1c',
  },
  primaryButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 999,
    backgroundColor: '#0f3f8c',
    shadowColor: '#0f3f8c',
    shadowOffset: {
      width: 0,
      height: 12,
    },
    shadowOpacity: 0.28,
    shadowRadius: 18,
    elevation: 7,
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
  },
  quickActionsCard: {
    borderRadius: 28,
    padding: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.72)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.54)',
    shadowColor: '#4b82bb',
    shadowOffset: {
      width: 0,
      height: 14,
    },
    shadowOpacity: 0.14,
    shadowRadius: 22,
    elevation: 6,
    gap: 14,
  },
  quickActionsTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#0f172a',
  },
  secondaryButtons: {
    gap: 12,
  },
  secondaryButton: {
    borderRadius: 22,
    paddingVertical: 16,
    paddingHorizontal: 18,
    backgroundColor: '#f8fbff',
    borderWidth: 1,
    borderColor: '#d7e9ff',
  },
  secondaryButtonLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#163b72',
  },
  secondaryButtonText: {
    marginTop: 4,
    fontSize: 14,
    color: '#62748c',
  },
});
