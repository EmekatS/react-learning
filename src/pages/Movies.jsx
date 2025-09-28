import React, { use, useEffect, useState } from 'react'
import Nav from '../components/Nav'
import { useColor } from '../Context';
import Loader from '../components/Loader';
import { backInOut, motion, MotionConfig } from "motion/react"
import { Link } from 'react-router';

const Movies = () => {
    const {color} = useColor();
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [genre, setGenre] = useState("all");
    const [page, setPage] = useState(1);

    useEffect(() => {
        const fetchMovies = async () => {
            try{
                const response = await fetch(
                    `https://${import.meta.env.VITE_MOVIE_API_HOST}/list_movies.json?limit=20&page=${page}&quality=all&genre=${genre}&minimum_rating=0&query_term=0&sort_by=date_added&order_by=desc&with_rt_ratings=false`,
                    {
                        method: "GET",
                        headers: {
                            'x-rapidapi-key': import.meta.env.VITE_MOVIE_API_KEY,
                            'x-rapidapi-host': import.meta.env.VITE_MOVIE_API_HOST,
                        },
                    }
                );
                const data = await response.json();
                console.log(data);
                setMovies(data.data?.movies || []);
            }catch (err){
                console.log("Error fetching movies", err);
                setError(err);
            }finally{
                setLoading(false);
            }
        }

        fetchMovies();
    }, [genre, page]);

    if(error){
        return(
            <div>
                <Nav />
                <div className='flex justify-center items-center h-full w-full'>
                    <h1 className='text-red-500'>Error loading Movies, try again later</h1>
                    <p>Error {error.message}</p>
                </div>
            </div>
        )
    }
    if(loading){
        return <Loader />
    }

  return (
    <>
    <Nav />
    <section className='flex flex-col gap-10'>
        <div className='flex justify-between items-center'>
            <h1 className='text-2xl font-bold' style={{color: color}}>Movies</h1>
            <div>
                <label htmlFor="Headline">
                    <span className="text-sm font-medium" style={{ color: color }}> Category </span>

                    <select
                    name="Headline"
                    id="Headline"
                    className="mt-0.5 w-full rounded border-gray-300 shadow-sm sm:text-sm h-10 px-1 outline-0"
                    value={genre}
                    onChange={(e) => {setGenre(e.target.value); setPage(0)}}
                    >
                    <option value="all">All</option>
                    <option value="action">Action</option>
                    <option value="comedy">Comedy</option>
                    <option value="western">Western</option>
                    <option value="horror">Horror</option>
                    <option value="animation">Animation</option>
                    <option value="thriller">Thriller</option>
                    <option value="romance">Romance</option>
                    <option value="sci-fi">Sci Fi</option>
                    </select>
                </label>
                </div>
        </div>
        <MotionConfig transition={{ duration: .3, ease: backInOut }}>
            <div className='grid grid-cols-5 gap-10 max-sm:grid-cols-2'>
                {movies.map((movie) => (
                    <div key={movie.id} className='flex flex-col gap-5'>
                        <motion.img whileHover={{ scale: 1.05, rotate: 3 }} src={movie.medium_cover_image} alt={movie.title} className='rounded-xl shadow-xl' />
                        <h1 className='font-semibold'>{movie.title}</h1>
                        <Link to={movie.url} className='text-white w-fit px-4 py-1 rounded' style={{background: color}}>Download</Link>
                    </div>
                ))}
            </div>
        </MotionConfig>
        <div className='flex justify-center items-center w-full'>
            <ul className="flex justify-center gap-1 text-gray-900">
                <li>
                    <a
                    onClick={() => {setPage(page - 1)}}
                    className="grid size-8 place-content-center rounded border border-gray-200 transition-colors hover:bg-gray-50 rtl:rotate-180"
                    aria-label="Previous page"
                    >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="size-4"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                    >
                        <path
                        fillRule="evenodd"
                        d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                        clipRule="evenodd"
                        />
                    </svg>
                    </a>
                </li>

                <li>
                    <label htmlFor="Page">

                    <input
                        type="number"
                        id="Page"
                        value={page}
                        className="h-8 w-16 rounded border-gray-300 sm:text-sm outline-0"
                        onChange={(e) => {setPage(e.target.value)}}
                    />
                    </label>
                </li>

                <li>
                    <a
                    onClick={() => {setPage(page + 1)}}
                    className="grid size-8 place-content-center rounded border border-gray-200 transition-colors hover:bg-gray-50 rtl:rotate-180"
                    aria-label="Next page"
                    >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="size-4"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                    >
                        <path
                        fillRule="evenodd"
                        d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                        clipRule="evenodd"
                        />
                    </svg>
                    </a>
                </li>
                </ul>
        </div>
    </section>
    </>
  )
}

export default Movies