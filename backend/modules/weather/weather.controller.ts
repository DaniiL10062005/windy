import service from "./weather.service";

const getWeatherInThisDay = async (req: any, res: any) => {
  const city = req.query.city;
  try {
    const weather = await service.getWeatherInThisDay(city);
    res.json(weather);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch weather data" });
  }
};

const getWeatherInThreeDays = async (req: any, res: any) => {
  const city = req.query.city;
  try {
    const weather = await service.getWeatherInThreeDays(city);
    res.json(weather);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch weather data" });
  }
};

export default {
  getWeatherInThisDay,
  getWeatherInThreeDays,
};
