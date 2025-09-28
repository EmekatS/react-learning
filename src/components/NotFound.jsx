import React from 'react'

const NotFound = () => {
  return (
    <div>
        <SplitText
            text="404 - Not Found"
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

export default NotFound