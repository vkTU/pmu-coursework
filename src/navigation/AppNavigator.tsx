import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { AboutScreen } from '../screens/AboutScreen';
import { CitiesScreen } from '../screens/CitiesScreen';
import { CityDetailsScreen } from '../screens/CityDetailsScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#d7ecff',
          },
          headerTintColor: '#0f172a',
          headerTitleStyle: {
            fontWeight: '700',
            fontSize: 18,
          },
          headerShadowVisible: false,
          contentStyle: {
            backgroundColor: '#e9f6ff',
          },
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Начало' }} />
        <Stack.Screen name="Cities" component={CitiesScreen} options={{ title: 'Градове' }} />
        <Stack.Screen
          name="CityDetails"
          component={CityDetailsScreen}
          options={({ route }) => ({ title: route.params.city.name })}
        />
        <Stack.Screen
          name="About"
          component={AboutScreen}
          options={{ title: 'За приложението' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
