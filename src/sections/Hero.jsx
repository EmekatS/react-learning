import Button from "../components/Button";
import hero_img from "../assets/hero-img.svg";
import { hero_content } from "../constants";
import { useColor } from "../Context";
import { motion, MotionConfig, useInView } from "motion/react"
import { useEffect, useRef } from "react";

const Hero = () => {
    const {color} = useColor();
    const viewRef = useRef(null);
    const isInView = useInView(viewRef, { amount: 'all', once: true });

    useEffect(() => {
        console.log(isInView);
    }, [isInView]);
     
    console.log(color);
    return(
        <>
        <MotionConfig transition={{ duration: 1 }}>
            <section className="flex h-screen items-center justify-between max-sm:flex-col max-sm:mt-20">
                <motion.div 
                ref={viewRef}
                className="flex flex-col w-[45%] space-y-8 max-sm:w-full max-sm:items-center max-sm:-mb-20 relative"
                initial={{ opacity: 0, left: '50px'}}
                whileInView={{ opacity: 1, left: '0px' }}
                // viewport={{ amount: "all", once: true }}
                >
                    <motion.h1 className="text-5xl text-[#2e271d] font-bodleading-tight mb-6 max-sm:text-3xl max-sm:text-center relative"
                    // initial={{ opacity: 0, top: '50px' }}
                    // whileInView={{ opacity: 1, top: '0px' }}
                    >{hero_content.header}</motion.h1>
                    <p className="text-xl max-sm:text-center">{hero_content.sub_text}</p>
                    <Button context = {color} />
                </motion.div>
                <motion.div className="w-[50%] max-sm:w-full relative"
                initial={{ opacity: 0, right: '50px'}}
                whileInView={{ opacity: 1, left: '0px' }}>
                    <img src={hero_img} />
                </motion.div>
            </section>
        </MotionConfig>
        </>
    )
}

export default Hero;