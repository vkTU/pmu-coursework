import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { ScreenBackground } from '../components/ScreenBackground';

export function AboutScreen() {
  return (
    <ScreenBackground>
      <ScrollView contentContainerStyle={styles.content} style={styles.screen}>
        <View style={styles.heroCard}>
          <Text style={styles.eyebrow}>Информация</Text>
          <Text style={styles.title}>За приложението</Text>
          <Text style={styles.lead}>
            Това мобилно приложение е създадено като курсова работа по ПМУ и
            представя актуално време и краткосрочна прогноза за избрани български градове.
          </Text>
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
    gap: 18,
  },
  heroCard: {
    borderRadius: 30,
    padding: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.76)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.56)',
    shadowColor: '#4b82bb',
    shadowOffset: {
      width: 0,
      height: 14,
    },
    shadowOpacity: 0.14,
    shadowRadius: 22,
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
  card: {
    borderRadius: 28,
    padding: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.76)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.56)',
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
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#0f172a',
  },
  lead: {
    fontSize: 16,
    lineHeight: 26,
    color: '#42536c',
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0f172a',
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 26,
    color: '#42536c',
  },
});
