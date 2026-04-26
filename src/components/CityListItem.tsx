import { Pressable, StyleSheet, Text, View } from 'react-native';

import { City } from '../types/city';

type CityListItemProps = {
  city: City;
  onPress: () => void;
};

export function CityListItem({ city, onPress }: CityListItemProps) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <View style={styles.leadingContent}>
        <View style={styles.cityBadge}>
          <Text style={styles.cityBadgeText}>{city.name.slice(0, 1)}</Text>
        </View>
        <View style={styles.textBlock}>
          <Text style={styles.cityName}>{city.name}</Text>
          <Text style={styles.subtitle}>Докоснете за подробна прогноза</Text>
        </View>
      </View>
      <View style={styles.trailingBadge}>
        <Text style={styles.trailingText}>Виж</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 18,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.88)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.68)',
    shadowColor: '#4b82bb',
    shadowOffset: {
      width: 0,
      height: 12,
    },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 5,
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.99 }],
  },
  leadingContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 14,
  },
  cityBadge: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#dcedff',
  },
  cityBadgeText: {
    fontSize: 22,
    fontWeight: '800',
    color: '#2563eb',
  },
  textBlock: {
    flex: 1,
  },
  cityName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0f172a',
  },
  subtitle: {
    marginTop: 4,
    fontSize: 14,
    color: '#5f6f86',
  },
  trailingBadge: {
    marginLeft: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: '#e9f3ff',
  },
  trailingText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1d4ed8',
  },
});
