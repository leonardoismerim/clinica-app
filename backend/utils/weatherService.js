const axios = require('axios');

async function getWeatherForecast(lat, lon, date) {
  try {
    // OpenWeatherMap API key - você precisa obter uma gratuita em https://openweathermap.org/api
    const API_KEY = process.env.OPENWEATHER_API_KEY || 'your_api_key_here';

    // Converte data para timestamp Unix
    const targetDate = new Date(date);
    const now = new Date();

    // Se a data for hoje ou amanhã, usa forecast de 5 dias
    const daysDiff = Math.ceil((targetDate - now) / (1000 * 60 * 60 * 24));

    if (daysDiff < 0) {
      throw new Error('Data deve ser futura');
    }

    if (daysDiff <= 5) {
      // Usa One Call API 3.0 para previsão precisa
      const response = await axios.get(
        `https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${lon}&exclude=current,minutely,hourly,alerts&appid=${API_KEY}&units=metric&lang=pt_br`,
      );

      const daily = response.data.daily[daysDiff];
      const willRain =
        daily.weather.some((w) => w.main.toLowerCase().includes('rain')) ||
        daily.pop > 0.3; // probabilidade > 30%

      return {
        date: new Date(daily.dt * 1000).toISOString().split('T')[0],
        temp_max: Math.round(daily.temp.max),
        temp_min: Math.round(daily.temp.min),
        description: daily.weather[0].description,
        will_rain: willRain,
        rain_probability: Math.round(daily.pop * 100),
      };
    } else {
      // Para datas mais distantes, usa forecast de 16 dias (limitado pela API gratuita)
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=pt_br`,
      );

      // Filtra previsões para o dia alvo (meio-dia)
      const targetDay = targetDate.toISOString().split('T')[0];
      const forecasts = response.data.list.filter((f) => {
        const forecastDate = new Date(f.dt * 1000).toISOString().split('T')[0];
        return forecastDate === targetDay;
      });

      if (forecasts.length === 0) {
        throw new Error('Previsão não disponível para esta data');
      }

      const temps = forecasts.map((f) => f.main.temp);
      const willRain = forecasts.some((f) =>
        f.weather[0].main.toLowerCase().includes('rain'),
      );

      return {
        date: targetDay,
        temp_max: Math.round(Math.max(...temps)),
        temp_min: Math.round(Math.min(...temps)),
        description: forecasts[0].weather[0].description,
        will_rain: willRain,
        rain_probability: willRain ? 70 : 10, // estimativa
      };
    }
  } catch (error) {
    console.error('Erro ao buscar previsão:', error.message);
    throw error;
  }
}

module.exports = { getWeatherForecast };
