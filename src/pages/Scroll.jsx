import React, { useEffect, useRef } from 'react'
import Nav from '../components/Nav'
import { useColor } from '../Context'
import { backInOut, motion, MotionConfig, useInView, useScroll, useSpring, useTransform } from "motion/react"
import scroll_img from '../assets/home-hero.jpeg'
import { div } from 'motion/react-client'

const Scroll = () => {
    const {color} = useColor();
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress);
    const background = useTransform(scrollYProgress, [0, .5, .75, 1], ['#269b26', '#ece811', '#f4c107', '#f70505']);
  return (
    <>
    <Nav />
    <section className='space-y-8 h-[400vh] w-full justify-center items-center flex'>
        {/* <h1 className='text-2xl font-bold' style={{ color: color }}>Scroll</h1> */}
        <MotionConfig transition={{ duration: .8, ease: backInOut }}>
            {/* <motion.div className='h-[120vh] flex justify-center items-center w-full'>
              <motion.img style={{ width: scrollYProgress }} src={scroll_img} alt="" />
            </motion.div> */}
            {/* <motion.div className='w-full h-6 origin-left sticky top-10' style={{background, scaleX}} /> */}
            {/* <div className='space-y-10'> 
                <div><p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Vel incidunt assumenda nulla? A deleniti earum eligendi in voluptatum quis magni ut sit, aliquid natus odit cumque soluta modi magnam rem amet voluptatibus ducimus sunt perspiciatis. Quia fugit incidunt officiis sed placeat totam aliquam tempora molestias architecto quisquam, iusto possimus corrupti.</p></div>
                <div><p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Vel incidunt assumenda nulla? A deleniti earum eligendi in voluptatum quis magni ut sit, aliquid natus odit cumque soluta modi magnam rem amet voluptatibus ducimus sunt perspiciatis. Quia fugit incidunt officiis sed placeat totam aliquam tempora molestias architecto quisquam, iusto possimus corrupti.</p></div>
                <div><p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Vel incidunt assumenda nulla? A deleniti earum eligendi in voluptatum quis magni ut sit, aliquid natus odit cumque soluta modi magnam rem amet voluptatibus ducimus sunt perspiciatis. Quia fugit incidunt officiis sed placeat totam aliquam tempora molestias architecto quisquam, iusto possimus corrupti.</p></div>
                <div><p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Vel incidunt assumenda nulla? A deleniti earum eligendi in voluptatum quis magni ut sit, aliquid natus odit cumque soluta modi magnam rem amet voluptatibus ducimus sunt perspiciatis. Quia fugit incidunt officiis sed placeat totam aliquam tempora molestias architecto quisquam, iusto possimus corrupti.</p></div>
                <div><p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Vel incidunt assumenda nulla? A deleniti earum eligendi in voluptatum quis magni ut sit, aliquid natus odit cumque soluta modi magnam rem amet voluptatibus ducimus sunt perspiciatis. Quia fugit incidunt officiis sed placeat totam aliquam tempora molestias architecto quisquam, iusto possimus corrupti.</p></div>
                <div><p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Vel incidunt assumenda nulla? A deleniti earum eligendi in voluptatum quis magni ut sit, aliquid natus odit cumque soluta modi magnam rem amet voluptatibus ducimus sunt perspiciatis. Quia fugit incidunt officiis sed placeat totam aliquam tempora molestias architecto quisquam, iusto possimus corrupti.</p></div>
                <div><p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Vel incidunt assumenda nulla? A deleniti earum eligendi in voluptatum quis magni ut sit, aliquid natus odit cumque soluta modi magnam rem amet voluptatibus ducimus sunt perspiciatis. Quia fugit incidunt officiis sed placeat totam aliquam tempora molestias architecto quisquam, iusto possimus corrupti.</p></div>
                <div><p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Vel incidunt assumenda nulla? A deleniti earum eligendi in voluptatum quis magni ut sit, aliquid natus odit cumque soluta modi magnam rem amet voluptatibus ducimus sunt perspiciatis. Quia fugit incidunt officiis sed placeat totam aliquam tempora molestias architecto quisquam, iusto possimus corrupti.</p></div>
                <div><p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Vel incidunt assumenda nulla? A deleniti earum eligendi in voluptatum quis magni ut sit, aliquid natus odit cumque soluta modi magnam rem amet voluptatibus ducimus sunt perspiciatis. Quia fugit incidunt officiis sed placeat totam aliquam tempora molestias architecto quisquam, iusto possimus corrupti.</p></div>
                <div><p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Vel incidunt assumenda nulla? A deleniti earum eligendi in voluptatum quis magni ut sit, aliquid natus odit cumque soluta modi magnam rem amet voluptatibus ducimus sunt perspiciatis. Quia fugit incidunt officiis sed placeat totam aliquam tempora molestias architecto quisquam, iusto possimus corrupti.</p></div>
                <div><p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Vel incidunt assumenda nulla? A deleniti earum eligendi in voluptatum quis magni ut sit, aliquid natus odit cumque soluta modi magnam rem amet voluptatibus ducimus sunt perspiciatis. Quia fugit incidunt officiis sed placeat totam aliquam tempora molestias architecto quisquam, iusto possimus corrupti.</p></div>
                <div><p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Vel incidunt assumenda nulla? A deleniti earum eligendi in voluptatum quis magni ut sit, aliquid natus odit cumque soluta modi magnam rem amet voluptatibus ducimus sunt perspiciatis. Quia fugit incidunt officiis sed placeat totam aliquam tempora molestias architecto quisquam, iusto possimus corrupti.</p></div>
                <div><p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Vel incidunt assumenda nulla? A deleniti earum eligendi in voluptatum quis magni ut sit, aliquid natus odit cumque soluta modi magnam rem amet voluptatibus ducimus sunt perspiciatis. Quia fugit incidunt officiis sed placeat totam aliquam tempora molestias architecto quisquam, iusto possimus corrupti.</p></div>
            </div> */}
            {/* <InViewAppear /> */}
            <ImgEffect />
        </MotionConfig>
    </section>
    </>
  )
}

const InViewAppear = () => {
  const scrollRef = useRef(null);
  const isInView = useInView(scrollRef, { margin: '-200px', });
  const {color} = useColor();

  return(
    <>
      <div className='!h-[200vh] flex justify-center w-full place-content-center'>
        <div className='flex justify-center items-center w-96 h-32 relative my-auto' ref={scrollRef} >
          <h1 className='relative uppercase z-0 font-black text-3xl' style={{ color: color }}>Motion Magic!</h1>
          <motion.div animate={{ y: isInView ? '-100%' : '0%' }} className='absolute origin-bottom z-10 w-full h-1/2 bg-blue-400 left-0 top-0'></motion.div>
          <motion.div animate={{ y: isInView ? '100%' : '0%' }} className='absolute origin-top z-10 w-full h-1/2 bg-blue-400 left-0 top-1/2'></motion.div>
        </div>
      </div>
    </>
  )
}

const ImgEffect = () => {
  const imgRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: imgRef,
  });
  const increase = useTransform(scrollYProgress, [0, 1], ["0deg", "180deg"])
  return(
    <>
      <motion.div ref={imgRef} style={{ increase }} className='size-80 bg-indigo-400  ' />
    </>
  )
}

export default Scroll