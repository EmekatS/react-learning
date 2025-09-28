import React, { useEffect, useState } from 'react'
import Loader from '../components/Loader'
import Button from '../components/Button';
import { Link, useParams } from 'react-router';
import Nav from '../components/Nav';
import { ArrowBigLeft } from 'lucide-react';

const Posts = () => {
    const {id} = useParams();
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
        .then(response => response.json())
        .then(data => {
            setPosts(data);
            setLoading(false);
            console.log(data)
        })
        .catch(error => {
            console.error('Error fetching posts:', error);
            setLoading(false);
        });
    }, []);

    if (loading) {
        return <Loader />;
    }
  return (
    <div>
        <Nav />
        <section className='p-4 space-y-4'>
            <div>
                <h1 className='flex text-2xl items-center font-bold'><Link to="/post"><ArrowBigLeft /></Link> Posts</h1>
            </div>
            <div>
                <h1 className='font-semibold text-xl'>{posts.title}</h1>
                <p>{posts.body}</p>
            </div>
        </section>
    </div>
  )
}

export default Posts