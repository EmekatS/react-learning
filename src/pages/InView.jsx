import React, { useEffect, useRef, useState } from 'react'
import Nav from '../components/Nav'
import { useColor } from '../Context'
import { motion, useInView } from "motion/react"

const InView = () => {
  const {color} = useColor();
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 'all' });
  const [isOn, setIsOn] = useState(false);

  useEffect(() => {
    console.log(`Switch is ${isOn} and view is ${isInView}`)
  }, [isOn, isInView]);
  return (
    <>
    <Nav />
    <section>
        <h1 className='font-bold text-2xl' style={{color: color}}>In View</h1>
        <button className='bg-indigo-400 text-white px-5 py-2 rounded-xl' onClick={() => setIsOn(!isOn)}>click</button>
        <div className='w-full h-[250vh]'>
        </div>
        <motion.div 
        className='w-full bg-indigo-300 shadow-md flex flex-col justify-center items-center'
        initial={{ height: 0 }}
        whileInView={{ height: 200 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        ref={ref}>
            <motion.h1 
            initial={{ opacity: 0 }}
            whileInView={{opacity: 1}}
            transition={{ duration: 1 }}
            className='text-white font-bold text-xl'>Testing Framer motion animation</motion.h1>
            <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{opacity: 1}}
            transition={{ duration: 1.1 }}
            className='!text-white tracking-wide font-mono'>Testing Framer motion animation</motion.p>
        </motion.div>
    </section>
    </>
  )
}

export default InView