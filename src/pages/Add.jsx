import React, { useEffect, useState } from 'react'
import Nav from '../components/Nav'
import { useColor } from '../Context';
import Button from '../components/Button';

const Add = () => {
    const {color} = useColor();
    const [title, setTitle] = useState("Title goes here");
    const [body, setBody] = useState("Body goes here");

   
    const addPost = (e) => {
        e.preventDefault();
        // console.log(title, body);
        fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',
            body: JSON.stringify({
                title: title,
                body: body,
                userId: 1,
            }),
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
            },
        })
            .then((response) => response.json())
            .then((json) => console.log(json));
    }


     return (
    <div>
        <Nav />
        <section className='w-full h-screen flex flex-col justify-center items-center'>
            <form onSubmit={addPost} className='shadow-md h-fit p-5 space-y-8'>
                <h1 className={`text-2xl font-bold`} style={{color: color}}>Add Post - {title}</h1>
                <label htmlFor="Title">
                    <span className="text-sm font-medium text-gray-700"> Title </span>

                    <input
                        type="text"
                        id="Email"
                        className="mt-0.5 w-full rounded border-1 border-gray-300 shadow-sm sm:text-sm h-10 px-3"
                        onChange={(e) => setTitle(e.target.value)}
                        value={title}
                    />
                </label>
                <label htmlFor="Body">
                    <span className="text-sm font-medium text-gray-700"> Body </span>

                    <textarea
                        id="Body"
                        className="mt-0.5 w-full resize-none rounded border-1 border-gray-300 shadow-sm sm:text-sm px-3 py-2"
                        rows="4"
                        onChange={(e) => setBody(e.target.value)}
                        value={body}
                    ></textarea>
                </label>
                <button type='submit' className={`bg-red-500 z-[99999] py-3 px-8 rounded-sm font-bold cursor-pointer  text-white w-[200px]`} style={{background: color}} >Add Post</button>
            </form>
        </section>
    </div>
  )
}

export default Add