import React, {useEffect, useState} from 'react';
import {useParams} from "react-router";
import {useFetching} from "../hooks/useFetching";
import PostService from "../API/PostService";
import Loader from "../UI/loader/loader";

const PostPages = () => {
    const params=useParams()
    const [post,setPost]=useState({})
    const [comment,setComment]=useState([])
    const [fetchPost,isLoading,error]=useFetching(async (id)=>{
        const response= await PostService.getById(id)
        setPost(response.data)
    })
    const [fetchComment,isComLoading,ComError]=useFetching(async (id)=>{
        const response=await PostService.getComment(id)
        setComment(response.data)
    })
    useEffect(()=>{
        fetchPost(params.id)
        fetchComment(params.id)
    },[params.id])
    return (
        <div>
           <h1>Ми відкрили сторінку поста з ID={params.id}</h1>
            {isLoading
                ? <Loader/>
                : <div> {post.id}.{post.title}</div>
            }
            <h1>Коментарі</h1>
                {isComLoading
                    ?<Loader/>
                    : <div >
                        {comment.map(comm =>
                            <div key={comm.id} style={{marginTop: 15}}>
                                <h5>{comm.email}</h5>
                                <div>{comm.body}</div>
                            </div>
                        )}
                    </div>
                }
        </div>
    );
};

export default PostPages;