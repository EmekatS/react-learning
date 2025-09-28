import React from 'react'
import toast from 'react-hot-toast'
import { useColor } from '../Context'

const Button = props => {
  const {color} = useColor();
  // const alert = () => {
  //   toast('Thanks for showing interest! We will notify you once we launch.')
  // }
  return (
    <button className={`bg-red-500 z-[99999] py-3 px-8 rounded-sm font-bold cursor-pointer  text-white w-[200px]`} style={{background: color}}>{props.context}</button>
  )
}

export default Button;