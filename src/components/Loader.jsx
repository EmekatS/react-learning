import React from 'react'
import SplitText from "./SplitText";

const Loader = () => {
  return (
    <div className='h-screen w-full flex justify-center items-center flex-col space-y-5'>
        <div className='size-10 rounded-full border-r-2 border-b-2 border-black animate-spin bg-white '></div>
        <SplitText
            text="Loading..."
            className="text-4xl font-semibold text-center"
            delay={100}
            duration={0.9}
            ease="power3.out"
            splitType="chars"
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
            rootMargin="-100px"
            textAlign="center"
            />
    </div>
  )
}

export default Loader