import React, { useState } from 'react'
import Nav from '../components/Nav'
import { useColor } from '../Context'
import { motion, MotionConfig } from "motion/react"

const Gestures = () => {
    const {color} = useColor();
    const [isOn, setIsOn] = useState(false)
  return (
    <>
    <Nav />
    <MotionConfig transition={{
        duration: .7,
        ease: 'backInOut',
        type: 'spring'
    }}>
        <section className='flex justify-center items-center gap-10 !h-screen'>
            <motion.button 
            className='mt-20 cursor-pointer rounded-md text-white px-8 py-2 font-mono font-semibold w-fit' 
            style={{background: color}}
            whileHover={{
                scale: 1.05,
                // border: '5px solid yellow',
                color: 'yellow',
                borderRadius: '30px',
                x: -5,
                y: -5,
            }}
            whileTap={{
                scale: .9,
                rotate: 2,
                color: 'white',
                borderRadius: '15px',
                x: -2,
                y: -2
            }}>Gesture Animation</motion.button>
            <motion.button className='mt-20 cursor-pointer rounded-md text-white px-8 py-2 font-mono font-semibold w-fit' 
            style={{background: color}}
            whileHover={{
                height: 50
            }}
            whileTap={{
                width: 250
            }}>Gesture Animation</motion.button>
            <button className='h-12 w-30 rounded-full px-2 flex items-center cursor-pointer' style={{ background: color, justifyContent: (isOn ? 'flex-start' : 'flex-end') }} onClick={() => setIsOn(!isOn)}>
                <motion.div whileTap={{  }} layout className='bg-white w-15 h-10 rounded-full' />
            </button>
        </section>
    </MotionConfig>
    </>
  )
}

export default Gestures