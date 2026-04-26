import { FlatList, StyleSheet, Text, View } from 'react-native';

import { CityListItem } from '../components/CityListItem';
import { ScreenBackground } from '../components/ScreenBackground';
import { BULGARIAN_CITIES } from '../data/cities';
import { CitiesScreenProps } from '../navigation/types';

export function CitiesScreen({ navigation }: CitiesScreenProps) {
  return (
    <ScreenBackground>
      <View style={styles.screen}>
        <FlatList
          data={BULGARIAN_CITIES}
          keyExtractor={(item) => item.name}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View style={styles.headerCard}>
              <Text style={styles.eyebrow}>Избор на град</Text>
              <Text style={styles.title}>Български градове</Text>
              <Text style={styles.subtitle}>
                Изберете един от подготвените градове, за да отворите подробната прогноза.
              </Text>
            </View>
          }
          renderItem={({ item }) => (
            <CityListItem
              city={item}
              onPress={() => navigation.navigate('CityDetails', { city: item })}
            />
          )}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
      </View>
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
    paddingBottom: 30,
  },
  headerCard: {
    marginBottom: 18,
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
    gap: 8,
  },
  eyebrow: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: '#315d97',
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#0f172a',
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 24,
    color: '#55657d',
  },
  separator: {
    height: 14,
  },
});
