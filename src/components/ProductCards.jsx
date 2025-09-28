import React from 'react'
import { useColor } from '../Context'

const productCards = (props) => {
  const {color} = useColor();
  return (
    <>
        <div className="p-10 flex flex-col space-y-6">
            <div className='size-[35px] rounded-xl' style={{background: color}}></div>
            <div className='space-y-3'>
                <h2 className='font-medium text-2xl text-[#2e271d]'>{props.title}</h2>
                <p className='text-[#544837]'>{props.desc}
                    
                </p>
            </div>
        </div>
    </>
  )
}

export default productCards