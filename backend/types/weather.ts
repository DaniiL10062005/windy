export type WeatherInThisDay = {
  city: string;
  temperature: string;
  feelsLike: string;
  humidity: string;
  windKmph: string;
  description: string;
  descriptionRu: string;
  hourly: WeatherInHourly[];
};

export type WeatherInHourly = {
  time: string;
  temperature: string;
  wind: string;
  humidity: string;
  description: string;
  descriptionRu: string;
};
export type WeatherInDay = {
  date: string;
  temp: string;
  hours: WeatherInHourly[];
};
export type WeatherInThreeDays = {
  city: string;
  days: WeatherInDay[];
};
