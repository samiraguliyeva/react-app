import './Jobsite.css';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Box, Container, Grid, Typography, Breadcrumbs } from '@mui/material';

const Jobsite = () => {

    const [posts, setposts] = useState([])
    const [errorMessage, errorPostsMessage] = useState('')

    useEffect(() => {
        axios.get('https://jsonplaceholder.typicode.com/posts').then(
            response => {
                // console.log(response.data);
                setposts(response.data);
            }
        ).catch(error => {
            // console.log(error.message);
            errorPostsMessage(error.message);
        })
    }, [])

    // const title = localStorage.getItem('title');
    //    const username = localStorage.removeItem('username');
    // const username = sessionStorage.getItem('title');




    return (
        <Box>
            <Container>
                <Box>
                    <Typography variant='h4' component="h2" sx={{ fontWeight: 'bold' }}>
                        Posts
                    </Typography>
                    <ul className="post-list">
                        {posts.map(post => (
                            <li key={post.id}>
                                <h4>{post.title}</h4>
                                <p>{post.body}</p>
                            </li>
                        ))}
                    </ul>
                </Box>
            </Container>
        </Box>
    );
}

export default Jobsite;