import { useState } from "react";
import "./searchBar.css";

const Api_key = '476540979458b36194e3ad059abae47c';
const Api_base = 'https://api.openweathermap.org/data/2.5/weather';

function SearchBox() {
  const [search, setSearch] = useState("");
  const [weather, setWeather] = useState({});
  const [error, setError] = useState(""); 

  const clickSearch = () => {
    if (!search) return; 

    const Url = `${Api_base}?q=${search}&appid=${Api_key}&units=metric`;
    console.log("URL : ",Url)

    fetch(Url)
      .then((res) => res.json())
      .then((result) => {
        if (result.cod === "404") {
          setError("City not found"); 
          setWeather({}); 
        } else {
          setWeather(result);
          setError(""); 
        }
      })
      .catch((err) => {
        console.error(err);
        setError("Something went wrong"); 
      });
  };

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search a city"
        onChange={(e) => setSearch(e.target.value)}
      />
      <button type="submit" onClick={clickSearch}>Search</button>

      {error && <p>{error}</p>} 

      {!error && weather.name && (
        <>
          <p>City: {weather.name}</p>
          <p>Temperature: {weather.main.temp} °C</p>
          <p>Pressure: {weather.main.pressure} hPa</p>
          <p>Humidity: {weather.main.humidity} %</p>
        </>
      )}
    </div>
  );
}

export default SearchBox;
