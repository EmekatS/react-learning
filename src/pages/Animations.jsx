import React, { useState } from 'react'
import Nav from '../components/Nav'
import { useColor } from '../Context'
import { animation_links } from '../constants';
import { Link } from 'react-router';

const Animations = () => {
    const {color} = useColor();
    return(
        <>
        <Nav />
        <section>
            <h1 className='text-2xl font-bold' style={{color: color}}>Animations</h1>
            <div className='w-full h-full flex flex-col space-y-5'>
                {animation_links.map((link, index) => (
                    <Link to={link.id} className='shadow-sm p-4'>
                        <div>
                            <h1 className='text-lg'>{link.title}</h1>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
        </>
    )
}

export default Animations