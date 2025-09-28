import React, { useEffect, useState } from 'react'
import Nav from '../components/Nav'

const MyApi = () => {
    const [business, setBusiness] = useState([]);
    const [error, setError] = useState('');
    
    useEffect(() => {
        const fetchBusinesses = async () =>{
            try{
                const response = await fetch(
                    'http://localhost:3001/api/businesses',
                )
                const data = await response.json();
                // console.log(data);
                setBusiness(data);
            }catch(err){
                setError(err.message);
            }
        }
        fetchBusinesses();
    }, [])

    console.log(business)
  return (
    <>
    <Nav />
    <section>
        <div className='bg-violet-600 size-36'>
            <p>ksfskdf</p>
            {business.map((b, index) => (
                <p key={index} className='bg-red-400'>{b.name}</p>
            ))}
        </div>
    </section>
    </>
  )
}

export default MyApi