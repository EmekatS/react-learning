import React, { useState } from 'react'
import { useColor } from '../Context';
import Nav from '../components/Nav';
import { AnimatePresence, motion } from "motion/react"

const Basics = () => {
    const {color} = useColor();
    const [isV, setIsV] = useState(true);
  return (
    <>
    <Nav />
    <section>
        <button className='bg-fuchsia-500 text-white px-10 py-3 cursor-pointer' onClick={() => setIsV(!isV)}>Framer Motion</button>
        <AnimatePresence>
            {isV && (
                <motion.div 
                initial={{
                    width: 500,
                    height: 500,
                }} 
                animate={{
                    width: 500,
                    height: [400, 300, 500, 100, 400],
                }} 
                exit={{
                    width: 500,
                    height: 500
                }} 
                transition={{
                    duration: 5, 
                    ease: 'linear',
                    times: [0, .20, .50, .90, 1]
                }} 
                className='w-screen h-100 flex flex-col gap-10 justify-center items-center'
                style={{background: color}}>
                </motion.div>
            )}
        </AnimatePresence>
    </section>
    </>
  )
}

export default Basics