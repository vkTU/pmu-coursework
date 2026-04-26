import { City } from '../types/city';
import { WeatherApiResponse, WeatherData } from '../types/weather';
import { getWeatherConditionLabel } from '../utils/weatherCode';

const WEATHER_API_URL = 'https://api.open-meteo.com/v1/forecast';
const INCOMPLETE_DATA_ERROR = 'Получени са непълни метеорологични данни.';

function buildWeatherUrl(city: City): string {
  const params = new URLSearchParams({
    latitude: city.latitude.toString(),
    longitude: city.longitude.toString(),
    current: 'temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code',
    daily: 'weather_code,temperature_2m_max,temperature_2m_min',
    forecast_days: '3',
    timezone: 'auto',
  });

  return `${WEATHER_API_URL}?${params.toString()}`;
}

function isNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

function isStringArrayWithMinimumLength(value: unknown, minLength: number): value is string[] {
  return (
    Array.isArray(value) &&
    value.length >= minLength &&
    value.slice(0, minLength).every((item) => typeof item === 'string' && item.length > 0)
  );
}

function isNumberArrayWithMinimumLength(value: unknown, minLength: number): value is number[] {
  return (
    Array.isArray(value) &&
    value.length >= minLength &&
    value.slice(0, minLength).every((item) => isNumber(item))
  );
}

function hasValidCurrentData(
  current: WeatherApiResponse['current'] | undefined,
): current is WeatherApiResponse['current'] {
  return (
    !!current &&
    isNumber(current.temperature_2m) &&
    isNumber(current.relative_humidity_2m) &&
    isNumber(current.wind_speed_10m) &&
    isNumber(current.weather_code)
  );
}

function hasValidDailyData(
  daily: WeatherApiResponse['daily'] | undefined,
): daily is WeatherApiResponse['daily'] {
  return (
    !!daily &&
    isStringArrayWithMinimumLength(daily.time, 3) &&
    isNumberArrayWithMinimumLength(daily.temperature_2m_max, 3) &&
    isNumberArrayWithMinimumLength(daily.temperature_2m_min, 3) &&
    isNumberArrayWithMinimumLength(daily.weather_code, 3)
  );
}

export async function fetchWeatherByCity(city: City): Promise<WeatherData> {
  const response = await fetch(buildWeatherUrl(city));

  if (!response.ok) {
    throw new Error('Неуспешна връзка с Open-Meteo API.');
  }

  const data = (await response.json()) as WeatherApiResponse;

  if (!hasValidCurrentData(data.current) || !hasValidDailyData(data.daily)) {
    throw new Error(INCOMPLETE_DATA_ERROR);
  }

  return {
    cityName: city.name,
    currentTemperature: data.current.temperature_2m,
    relativeHumidity: data.current.relative_humidity_2m,
    windSpeed: data.current.wind_speed_10m,
    weatherCode: data.current.weather_code,
    conditionLabel: getWeatherConditionLabel(data.current.weather_code),
    forecast: data.daily.time.slice(0, 3).map((date, index) => ({
      date,
      minTemperature: data.daily.temperature_2m_min[index],
      maxTemperature: data.daily.temperature_2m_max[index],
      weatherCode: data.daily.weather_code[index],
      conditionLabel: getWeatherConditionLabel(data.daily.weather_code[index]),
    })),
  };
}
