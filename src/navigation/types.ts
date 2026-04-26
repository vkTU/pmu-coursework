import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { City } from '../types/city';

export type RootStackParamList = {
  Home: undefined;
  Cities: undefined;
  CityDetails: { city: City };
  About: undefined;
};

export type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'Home'>;
export type CitiesScreenProps = NativeStackScreenProps<RootStackParamList, 'Cities'>;
export type CityDetailsScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'CityDetails'
>;
export type AboutScreenProps = NativeStackScreenProps<RootStackParamList, 'About'>;
