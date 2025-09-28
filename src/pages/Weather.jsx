import React, { useEffect, useState } from 'react'
import Nav from '../components/Nav'
import axios from 'axios'
import Loader from '../components/Loader';
import { useColor } from '../Context';

const Weather = () => {
    const [loading, setLoading] = useState(true);
    const [location, setLocation] = useState([]);
    const [weather, setWeather] = useState([]);
    const [forecast, setForecast] = useState([]);
    const [city, setCity] = useState(localStorage.getItem('city') || 'London');
    const [error, setError] = useState('');
    const { color } = useColor();

    useEffect(() => {
        const fetchWeather = async () => {
            try{
                const response = await axios.get(
                    `https://api.weatherapi.com/v1/current.json/forecast.json?alerts.json `,
                    {
                        params: {
                            key: 'd50fbe50bf9e4ff9969164240252209',
                            q: city
                        },
                    }
                );
                console.log(response.data);
                setForecast(response.data.forecast.forecastday[0].day.condition);
                setLocation(response.data.location);
                setWeather(response.data.current.condition);
                setError('');
            }catch(er){
                setError(er.message || 'Failed to fetch Weatther');
                setWeather(null);
            }finally{
                setLoading(false);
            }
        }
        fetchWeather();
    }, [city]);
    
    localStorage.setItem("city", city);

    if(loading){
        return <Loader />
    }
    if(error){
        return (
        <div className='w-full bg-neutral-200 h-screen flex justify-center items-center'>
            <h1 className='font-semibold text-2xl' style={{ color: color }}>Failed to fetch weather</h1>
        </div>
        )
    }


  return (
    <>
    <Nav />
    <section className='flex justify-center items-center w-full h-screen'>
        <div className='bg-neutral-100 border-1 w-[700px] rounded-3xl flex px-5 py-6 justify-between items-center'>
            <div className='w-full flex-col flex justify-center gap-3 items-center'>
                <img src={weather.icon} className='w-24'/>
                <div className='flex flex-col justify-center items-center'>
                    <h2 className='text-xl font-semibold font-mono tracking-wider' style={{ color: color }}>Experiencing {weather.text} in {location.name}</h2>
                    <p className='!text-black'>Forecast: {forecast.text}</p>
                </div>
                <div>
                    <label htmlFor="Headline">
                        {/* <span className="text-sm font-medium text-gray-700"> Headliner </span> */}

                        <select
                        name="Headline"
                        id="Headline"
                        value={city}
                        onChange={(e) => {setCity(e.target.value)}}
                        className="mt-0.5 !w-[300px] outline-0 rounded border-gray-300 border-1 px-1 h-8 sm:text-sm">
                            <option value="">Please select</option>
                            <option value="London">London</option>
                            <option value="Paris">Paris</option>
                            <option value="New York">New York</option>
                            <option value="Tokyo">Tokyo</option>
                            <option value="Sydney">Sydney</option>
                            <option value="Los Angeles">Los Angeles</option>
                            <option value="Toronto">Toronto</option>
                            <option value="Berlin">Berlin</option>
                            <option value="Madrid">Madrid</option>
                            <option value="Rome">Rome</option>
                            <option value="Dubai">Dubai</option>
                            <option value="Singapore">Singapore</option>
                            <option value="Mumbai">Mumbai</option>
                            <option value="Melbourne">Melbourne</option>
                            <option value="Johannesburg">Johannesburg</option>
                            <option value="Instanbul">Instanbul</option>
                            <option value="Mexico city">Mexico</option>
                        </select>
                    </label>
                    </div>
            </div>
        </div>
    </section>
    </>
  )
}

export default Weather