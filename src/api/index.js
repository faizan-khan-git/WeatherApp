const baseURL =
  "https://api.weatherapi.com/v1/current.json?key=b7788e5d6a79429ea5293841252307";

export const getWeatherDataForCity = async(city) => {
    const response = await fetch(`${baseURL}&q=${city}&aqi=yes`);
    return response.json();
};

export const getWeatherDataForLocation = async (lat, long) => {
  const response = await fetch(`${baseURL}&q=${lat},${long}&aqi=yes`);
  return response.json();
};


