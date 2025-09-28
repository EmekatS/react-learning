import React, { useEffect, useState } from 'react'
import Loader from '../components/Loader'
import Button from '../components/Button';
import { Link } from 'react-router';
import Nav from '../components/Nav';

const Posts = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/posts')
        .then(response => response.json())
        .then(data => {
            setPosts(data);
            setLoading(false);
        })
        .catch(error => {
            console.error('Error fetching posts:', error);
            setLoading(false);
        });
    }, []);

    if (loading) {
        return <Loader />;
    }
    // if (!posts.id) {
    //     return <NotFound />;
    // }
  return (
    <div>
        <Nav />
        <section>
            <div className='grid grid-cols-2 gap-4'>
                {posts.slice(0, 4).map(post => (
                    <div className='shadow-sm p-4 space-y-3' key={post.id}>
                        <span>{post.id}</span>
                        <h1 className='font-bold text-xl'>{post.title}</h1>
                        <p>{post.body}</p>
                        <Link to={`/post/${post.id}`}>
                            <Button context={"Read more"} />
                        </Link>
                    </div>
                ))}
            </div>
        </section>
    </div>
  )
}

export default Posts