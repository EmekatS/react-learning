import React from 'react'
import { motion, MotionConfig } from "motion/react"

const Footer = () => {
  return (
    <>
        <MotionConfig transition={{ duration: 1 }}>
          <footer className='px-30 py-4'>
            <div className='flex justify-between border-t-1 border-[#e1e1e1] p-2'>
                <motion.p className='relative'
                initial={{ opacity: 0, left: '50px' }}
                whileInView={{ opacity: 1, left: 0 }}>@ 2023 My-Store-Front</motion.p>
                <motion.p className='relative'
                initial={{ opacity: 0, right: '50px' }}
                whileInView={{ opacity: 1, right: 0 }}>All rights reserved</motion.p>
            </div>
          </footer>
        </MotionConfig>
    </>
  )
}

export default Footer