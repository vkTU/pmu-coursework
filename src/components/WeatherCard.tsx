import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { WeatherData } from '../types/weather';
import { formatHumidity, formatTemperature, formatWindSpeed } from '../utils/formatters';

type WeatherCardProps = {
  weather: WeatherData;
};

export function WeatherCard({ weather }: WeatherCardProps) {
  return (
    <LinearGradient
      colors={['rgba(15, 98, 195, 0.92)', 'rgba(84, 173, 255, 0.82)', 'rgba(194, 232, 255, 0.75)']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.card}
    >
      <View style={styles.topRow}>
        <View>
          <Text style={styles.eyebrow}>Текущо време</Text>
          <Text style={styles.cityName}>{weather.cityName}</Text>
        </View>
        <View style={styles.conditionBadge}>
          <Text style={styles.conditionBadgeText}>{weather.conditionLabel}</Text>
        </View>
      </View>

      <Text style={styles.temperature}>{formatTemperature(weather.currentTemperature)}</Text>
      <Text style={styles.temperatureCaption}>Актуални условия за момента</Text>

      <View style={styles.detailsRow}>
        <View style={styles.detailBox}>
          <Text style={styles.detailLabel}>Влажност</Text>
          <Text style={styles.detailValue}>{formatHumidity(weather.relativeHumidity)}</Text>
        </View>
        <View style={styles.detailBox}>
          <Text style={styles.detailLabel}>Вятър</Text>
          <Text style={styles.detailValue}>{formatWindSpeed(weather.windSpeed)}</Text>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 30,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.45)',
    shadowColor: '#2a6db0',
    shadowOffset: {
      width: 0,
      height: 18,
    },
    shadowOpacity: 0.2,
    shadowRadius: 28,
    elevation: 10,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
  },
  eyebrow: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    color: 'rgba(239, 248, 255, 0.92)',
  },
  cityName: {
    marginTop: 8,
    fontSize: 30,
    fontWeight: '700',
    color: '#f8fbff',
  },
  temperature: {
    marginTop: 26,
    fontSize: 64,
    fontWeight: '200',
    color: '#ffffff',
    letterSpacing: -2,
  },
  temperatureCaption: {
    marginTop: 8,
    fontSize: 15,
    color: 'rgba(239, 248, 255, 0.88)',
  },
  conditionBadge: {
    maxWidth: '48%',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: 'rgba(255, 255, 255, 0.16)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.24)',
  },
  conditionBadgeText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#ffffff',
    textAlign: 'center',
  },
  detailsRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 28,
  },
  detailBox: {
    flex: 1,
    borderRadius: 22,
    padding: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.20)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.22)',
  },
  detailLabel: {
    fontSize: 14,
    color: 'rgba(239, 248, 255, 0.82)',
  },
  detailValue: {
    marginTop: 6,
    fontSize: 19,
    fontWeight: '700',
    color: '#ffffff',
  },
});
