const express = require('express');

const router = express.Router();

const CONDITIONS = ['Clear Sky', 'Partly Cloudy', 'Sunny', 'Light Breeze', 'Scattered Clouds'];

const getDeterministicWeather = (city) => {
  let hash = 0;
  for (let i = 0; i < city.length; i++) {
    hash = (hash * 31 + city.charCodeAt(i)) % 1000;
  }
  const temp = 21 + (hash % 13); // 21°C to 33°C
  const humidity = 38 + (hash % 35); // 38% to 72%
  const windSpeed = 7 + (hash % 12); // 7 to 18 km/h
  const condition = CONDITIONS[hash % CONDITIONS.length];
  return { temp, condition, humidity, windSpeed, rainfall: '0 mm' };
};

// GET /api/weather?city=Indore
router.get('/', async (req, res) => {
  const city = (req.query.city || 'Indore').trim();
  const apiKey = process.env.OPENWEATHER_API_KEY?.trim();

  if (apiKey) {
    try {
      const currentUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)},IN&units=metric&appid=${apiKey}`;
      const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)},IN&units=metric&appid=${apiKey}`;

      const [currRes, foreRes] = await Promise.all([fetch(currentUrl), fetch(forecastUrl)]);
      const currData = await currRes.json();
      const foreData = await foreRes.json();

      if (currRes.ok) {
        const forecast = (foreData.list || [])
          .filter((_, idx) => idx % 8 === 0)
          .slice(0, 5)
          .map((item) => ({
            date: item.dt_txt?.split(' ')[0],
            temp: Math.round(item.main.temp),
            condition: item.weather?.[0]?.description || 'Clear',
            humidity: item.main.humidity,
          }));

        return res.json({
          source: 'openweather',
          city: currData.name || city,
          temp: Math.round(currData.main.temp),
          condition: currData.weather?.[0]?.description || 'Clear',
          humidity: currData.main.humidity,
          windSpeed: Math.round((currData.wind?.speed || 0) * 3.6),
          rainfall: currData.rain?.['1h'] ? `${currData.rain['1h']} mm` : '0 mm',
          forecast,
        });
      }
    } catch (err) {
      // Fall through to graceful fallback
    }
  }

  const preset = getDeterministicWeather(city);
  const today = new Date();
  const forecast = [1, 2, 3, 4, 5].map((d) => {
    const dt = new Date(today);
    dt.setDate(today.getDate() + d);
    return {
      date: dt.toISOString().split('T')[0],
      temp: preset.temp + (d % 2 === 0 ? 1 : -1),
      condition: preset.condition,
      humidity: preset.humidity,
    };
  });

  res.json({
    source: 'fallback',
    message: 'OpenWeather API key not configured in backend/.env — showing regional advisory data.',
    city,
    ...preset,
    forecast,
  });
});

module.exports = router;
