import React, { use, useEffect, useState } from 'react'
import Nav from '../components/Nav'
import { useColor } from '../Context';
import Loader from '../components/Loader';
import { h1 } from 'motion/react-client';

const Snap = () => {
    const {color} = useColor();
    const [cards, setCards] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchCards = async () => {
            try{
                const response = await fetch(
                    'https://marvel-snap-api.p.rapidapi.com/api/get-all-cards?page=1',
                    {
                        method: "GET",
                        headers: {
                            'x-rapidapi-key': 'cc588a92efmshcc63e0c3559044dp131305jsn194b7bcba3cb',
                            'x-rapidapi-host': 'marvel-snap-api.p.rapidapi.com',
                        },
                    }
                );
                const data = await response.json();
                console.log(data);
                setCards(data.data)
            }catch (err){
                console.log("Error fetching cards", err);
                setError(err);
            }finally{
                setLoading(false);
            }
        }

        fetchCards();
    }, [])

    // console.log(cards);

    if(error){
        return <div>
            <Nav />
            <div className='flex justify-center items-center h-full w-full'>
                <h1>Error loading cards, try again later</h1>
            </div>
            </div>
    }
  return (
    <>
    <Nav />
    <section>
        <h1 className='text-2xl font-bold' style={{color: color}}>Marvel Snap Cards</h1>
        <div className='grid grid-cols-5'>
            {cards.map((card) => (
                <div key={card.id}>
                    <h1>{card.name}</h1>
                    <p>{card.cost}</p>
                </div>
            ))}
        </div>
    </section>
    </>
  )
}

export default Snap