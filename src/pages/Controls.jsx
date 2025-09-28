import React, { useState } from 'react'
import Nav from '../components/Nav'
import { useColor } from '../Context'
import { motion, animationControls, useAnimationControls, AnimatePresence } from "motion/react"

const Controls = () => {
    const {color} = useColor();
    const controls = useAnimationControls();

    const handleClick = () => {
        controls.start("stretch");
    }
    const handleClose = () => {
        controls.start("exit");
    }
  return (
    <>
    <Nav />
    <section>
        <h1 className='font-bold text-2xl' style={{color: color}}>Animation Controls</h1>
        <AnimatePresence>
            <div className='h-screen w-full flex justify-between'>
                <div className='flex flex-col gap-9'>
                    <button onClick={handleClick} className='px-10 py-2 h-10 cursor-pointer bg-yellow-500 text-white'>Open</button>
                    <button onClick={handleClose} className='px-10 py-2 h-10 cursor-pointer bg-yellow-500 text-white'>Close</button>
                </div>
                <motion.div className='w-50 h-100 bg-red-500 flex flex-col gap-2 px-10 py-3 overflow-hidden'
                variants={{
                    initial: {
                        width: 20,
                    },
                    stretch: {
                        width: 400,
                    },
                    exit: {
                        width: 20
                    }
                }}
                initial="initial"
                animate={controls}
                exit="exit">
                    <a href="#" className='text-white'>Item</a>
                    <a href="#" className='text-white'>Item</a>
                    <a href="#" className='text-white'>Item</a>
                    <a href="#" className='text-white'>Item</a>
                </motion.div>
            </div>
        </AnimatePresence>
    </section>
    </>
  )
}

export default Controls