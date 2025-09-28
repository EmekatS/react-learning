import React from 'react'
import { api_links } from '../constants'
import { Link } from 'react-router'
import Nav from '../components/Nav'
import { useColor } from '../Context'

const Apis = () => {
    const {color} = useColor();
  return (
    <>
    <Nav />
    <section>
            {api_links.map((link, index) => (
                <Link to={link.id} key={index}>
                    <div className='shadow-sm p-4 space-y-3'>
                        <h1 className='text-xl font-semibold' style={{color: color}}>{link.title}</h1>
                        <p>{link.body}</p>
                    </div>
                </Link>
            ))}
    </section>
    </>
  )
}

export default Apis