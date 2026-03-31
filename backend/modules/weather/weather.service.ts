import { WeatherInThisDay, WeatherInThreeDays } from "../../types/weather";

const getWeatherInThisDay = async (city: string): Promise<WeatherInThisDay> => {
  const url = `https://wttr.in/${encodeURIComponent(city)}?format=j1`;

  const response = await fetch(url).then((res) => res.json());

  const current = response.data.current_condition?.[0];

  return {
    city,
    temperature: current?.temp_C,
    feelsLike: current?.FeelsLikeC,
    humidity: current?.humidity,
    windKmph: current?.windspeedKmph,
    description: current?.weatherDesc?.[0]?.value,
    descriptionRu: current?.lang_ru?.[0]?.value,
    hourly: response.data.weather?.[0]?.hourly?.map((hour: any) => ({
      time: hour.time,
      temperature: hour.tempC,
      wind: hour.windspeedKmph,
      humidity: hour.humidity,
      description: hour.weatherDesc?.[0]?.value,
      descriptionRu: hour.lang_ru?.[0]?.value,
    })),
  };
};

const getWeatherInThreeDays = async (
  city: string,
): Promise<WeatherInThreeDays> => {
  const url = `https://wttr.in/${encodeURIComponent(city)}?format=j1`;
  const response = await fetch(url).then((res) => res.json());

  return {
    city,
    days: response.data.weather.map((day: any) => {
      return {
        date: day.date,
        temp: day.avgtempC,
        hours: day.hourly.map((hour: any) => ({
          time: hour.time,
          temperature: hour.tempC,
          wind: hour.windspeedKmph,
          humidity: hour.humidity,
          description: hour.weatherDesc?.[0]?.value,
          descriptionRu: hour.lang_ru?.[0]?.value,
        })),
      };
    }),
  };
};

export default {
  getWeatherInThisDay,
  getWeatherInThreeDays,
};
