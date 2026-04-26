export type WeatherApiResponse = {
  current: {
    temperature_2m: number;
    relative_humidity_2m: number;
    wind_speed_10m: number;
    weather_code: number;
  };
  daily: {
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    weather_code: number[];
  };
};

export type ForecastDay = {
  date: string;
  minTemperature: number;
  maxTemperature: number;
  weatherCode: number;
  conditionLabel: string;
};

export type WeatherData = {
  cityName: string;
  currentTemperature: number;
  relativeHumidity: number;
  windSpeed: number;
  weatherCode: number;
  conditionLabel: string;
  forecast: ForecastDay[];
};
