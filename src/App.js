import { useEffect } from 'react';
import logo from './logo.svg';
import Card from './components/card';
import Input from './components/input';
import Button from './components/Button';
import './App.css';

import { useWeather } from './context/Weather';

function App() {
  const weather = useWeather();

  useEffect(() => {
    // get current location
    weather.fetchCurrentUserLocationData();
  }, [])
  return (
    <div className="App">
      <h1>Weather Forecast</h1>
      <Input />
      <Button onClick={weather.fetchData()} value = "Search" />
      <Card />
      <Button value = "Refresh" />
    </div>
  );
}

export default App;
