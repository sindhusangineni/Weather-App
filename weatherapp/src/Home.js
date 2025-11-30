import React, { useState } from 'react';
import './style.css';
import searchIcon from './images/search.png';
import cloudsIcon from './images/clouds.png';
import humidityIcon from './images/humidity.png';
import windIcon from './images/wind.png';
import clearIcon from './images/clear.png';
import drizzleIcon from './images/dizzling.png';
import mistIcon from './images/mist.png';
import rainIcon from './images/rain.png';
import axios from 'axios';

const Home = () => {
    const [data, setData] = useState({
        celcius: 10,
        name: 'London',
        humidity: 10,
        speed: 2,
        image: cloudsIcon
    });
    const [name, setName] = useState('');
    const [error, setError] = useState('');

    const handleClick = () => {
        if (name !== "") {
            const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${name}&appid=47feab4b51ba6e4d686772c1da015ef9&units=metric`;
            axios.get(apiUrl)
                .then(res => {
                    let imagePath = '';
                    switch (res.data.weather[0].main) {
                        case "Clouds": imagePath = cloudsIcon; break;
                        case "Clear": imagePath = clearIcon; break;
                        case "Rain": imagePath = rainIcon; break;
                        case "Drizzle": imagePath = drizzleIcon; break;
                        case "Mist": imagePath = mistIcon; break;
                        default: imagePath = cloudsIcon;
                    }

                    setData({
                        celcius: res.data.main.temp,
                        name: res.data.name,
                        humidity: res.data.main.humidity,
                        speed: res.data.wind.speed,
                        image: imagePath
                    });
                    setError('');
                })
                .catch(err => {
                    if (err.response && err.response.status === 404) {
                        setError("Invalid city Name");
                    } else {
                        setError('');
                    }
                });
        }
    };

    return (
        <div className='container'>
            <div className='weather'>
                <div className='search'>
                    <input type='text' placeholder='Enter city name' onChange={e => setName(e.target.value)} />
                    <button onClick={handleClick}><img src={searchIcon} alt='search' /></button>
                </div>
                <div className="error">
                    <p>{error}</p>
                </div>
                <div className="winfo">
                    <img src={data.image} alt="weather icon" className="weathericons weather-main" />
                    <h1>{Math.round(data.celcius)}°C</h1>
                    <h2>{data.name}</h2>
                    <div className="details">
                        <div className="col">
                            <img src={humidityIcon} alt="humidity" className="weathericons small" />
                            <div className="humidity">
                                <p>{Math.round(data.humidity)}%</p>
                                <p>Humidity</p>
                            </div>
                        </div>
                        <div className="col">
                            <img src={windIcon} alt="wind" className="weathericons small" />
                            <div className="wind">
                                <p>{Math.round(data.speed)}km/h</p>
                                <p>Wind</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;