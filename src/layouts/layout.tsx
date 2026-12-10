import SearchBar from '../components/search-bar/search-bar.tsx';
import WeatherCard from '../components/weather-card/weather-card.tsx';
import { useState } from 'react';
import type { Status, Weather } from '../types/types.ts';

export default function Layout() {
  const [weather, setWeather] = useState<Weather | null>(null);
  const [status, setStatus] = useState<Status>('idle');

  return (
    <main className="container mx-auto p-5 min-h-screen">
      <SearchBar onWeatherChange={setWeather} onStatusChange={setStatus} status={status} />
      <WeatherCard weather={weather} status={status} />
    </main>
  );
}
