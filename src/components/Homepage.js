import { useEffect, useState } from 'react';
import portrait from '../assets/personal_photos/Glasgow.jpg';

function Homepage() {
  const [city, setCity] = useState('');

  useEffect(() => {
    let isActive = true;
    const apiKey = process.env.OPENWEATHER_API_KEY;

    if (!apiKey) {
      console.error('City lookup is not configured. Add OPENWEATHER_API_KEY.');
      return () => {
        isActive = false;
      };
    }

    if (!navigator.geolocation) {
      console.error(
        'Location lookup failed: browser geolocation is unsupported.',
      );
      return () => {
        isActive = false;
      };
    }

    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const params = new URLSearchParams({
            lat: String(coords.latitude),
            lon: String(coords.longitude),
            limit: '1',
            appid: apiKey,
          });
          const response = await fetch(
            `https://api.openweathermap.org/geo/1.0/reverse?${params}`,
          );
          if (!response.ok) {
            throw new Error(
              `OpenWeather geocoding failed with status ${response.status}.`,
            );
          }

          const results = await response.json();
          const resolvedCity = Array.isArray(results) ? results[0]?.name : '';

          if (!resolvedCity) {
            throw new Error('No city was returned for the current location.');
          }

          if (isActive) {
            setCity(resolvedCity);
          }
        } catch (error) {
          console.error('City lookup failed:', error);
        }
      },
      (error) => {
        if (!isActive) {
          return;
        }
        console.error('Location access failed:', error);
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
    );

    return () => {
      isActive = false;
    };
  }, []);

  return (
    <main className="container">
      <section className="intro" id="home">
        <div id="about">
          <h1 className={`welcome${city ? ' welcome-city-loaded' : ''}`}>
            Hello{city ? ` ${city}` : ''}, I’m Kelly.
          </h1>
          <p>
            I'm a software engineer with a passion for learning. Use this page
            to explore my interests and to send me a message saying hello :)
          </p>
        </div>
        <img className="portrait" src={portrait} alt="Kelly in Glasgow" />
      </section>
    </main>
  );
}

export default Homepage;
