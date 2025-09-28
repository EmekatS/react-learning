import React, { useState } from 'react'

const Counter = () => {
    const [count, setCount] = useState(1);

  return (
    <section>
        <div className='d'>
            <h1>{count}</h1>
            <button onClick={() => setCount(count + 3)}>Add</button>
        </div>
        <div className='d'>
            <div className='d-box'></div>
            
        </div>
    </section>
  )
}

export default Counter