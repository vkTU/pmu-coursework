import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { ErrorView } from '../components/ErrorView';
import { ForecastCard } from '../components/ForecastCard';
import { LoadingView } from '../components/LoadingView';
import { ScreenBackground } from '../components/ScreenBackground';
import { WeatherCard } from '../components/WeatherCard';
import { useWeather } from '../hooks/useWeather';
import { CityDetailsScreenProps } from '../navigation/types';

export function CityDetailsScreen({ route }: CityDetailsScreenProps) {
  const { city } = route.params;
  const { weather, isLoading, isRefreshing, error, refresh } = useWeather(city);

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
          <Text style={styles.eyebrow}>Подробна прогноза</Text>
          <Text style={styles.title}>{city.name}</Text>
          <Text style={styles.subtitle}>
            Текущи показатели и кратка 3-дневна прогноза за лесна демонстрация.
          </Text>
        </View>

        {weather ? <WeatherCard weather={weather} /> : null}

        {error ? (
          <View style={styles.inlineErrorCard}>
            <Text style={styles.inlineError}>{error}</Text>
          </View>
        ) : null}

        <Pressable onPress={() => void refresh()} style={styles.refreshButton}>
          <Text style={styles.refreshButtonText}>
            {isRefreshing ? 'Обновяване...' : 'Обнови прогнозата'}
          </Text>
        </Pressable>

        <View style={styles.forecastSection}>
          <View style={styles.forecastHeader}>
            <Text style={styles.sectionTitle}>3-дневна прогноза</Text>
            <Text style={styles.sectionSubtitle}>Минимални и максимални температури</Text>
          </View>
          <View style={styles.forecastList}>
            {weather?.forecast.map((forecastDay) => (
              <ForecastCard
                key={`${city.name}-${forecastDay.date}`}
                forecastDay={forecastDay}
              />
            ))}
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
    gap: 8,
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
  },
  inlineErrorCard: {
    borderRadius: 20,
    padding: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.80)',
  },
  inlineError: {
    fontSize: 15,
    lineHeight: 22,
    color: '#b91c1c',
  },
  refreshButton: {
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
  refreshButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
  },
  forecastSection: {
    borderRadius: 28,
    padding: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.72)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.56)',
    shadowColor: '#4b82bb',
    shadowOffset: {
      width: 0,
      height: 14,
    },
    shadowOpacity: 0.14,
    shadowRadius: 20,
    elevation: 6,
    gap: 16,
  },
  forecastHeader: {
    gap: 6,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#0f172a',
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#5f6f86',
  },
  forecastList: {
    gap: 12,
  },
});
