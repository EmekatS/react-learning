import React from 'react'
// import ProductCard from '../components/productCards'
import Button from '../components/Button'
import { motion, MotionConfig } from "motion/react"

const Features = () => {
  return (
    <>
        <MotionConfig transition={{ duration: 1 }}>
            <section className='flex flex-col items-center space-y-10'>
                <div className='w-[800px] max-sm:w-[300px]'>
                    <motion.h1 className='text-5xl text-[#2e271d] leading-tight mb-6 text-center max-sm:text-3xl relative'
                    initial={{ opacity: 0, top: "50px" }} whileInView={{ opacity: 1, top: 0 }}>How MyStoreFront helps your business grow</motion.h1>
                </div>
                {/* <div className='grid grid-cols-2 w-full'>
                    <ProductCard title = {"Reach a wider audience"} desc = {"By having an online store, you can reach customers from all over the world, not just those in your local area. This means you have access to a larger customer base, which can lead to increased sales and revenue."}  />
                    <ProductCard title = {"24/7 availability"} desc = {"With an online store, your business is open 24/7. Customers can shop at any time, which can lead to more sales and a better customer experience."} />
                    <ProductCard title = {"Cost-effective"} desc = {"Setting up an online store is often more cost-effective than opening a physical storefront. You don't need to worry about rent, utilities, and other overhead costs associated with a brick-and-mortar store."} />
                    <ProductCard title = {"Marketing opportunities"} desc = {"An online store provides a variety of marketing opportunities, including email marketing, social media marketing, and search engine optimization. These channels can help you reach new customers and drive more sales."} />
                </div> */}
                <div className='flex justify-center'>
                    <Button context = {"Join the waitlist!"} />
                </div>
            </section>
        </MotionConfig>
    </>
  )
}

export default Features