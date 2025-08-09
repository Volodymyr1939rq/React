import React, {useState} from 'react';
import MyInput from "../UI/input/MyInput";
import MyButton from "../UI/button/MyButton";

const PostForm = ({create}) => {
    const [post,setPost]=useState({title:'',body:''})

    const addNewPost=(e)=>{
        e.preventDefault()

        const newPost={
            ...post,id:Date.now()
        }
        setPost({title:'',body:''})
        create(newPost)
    }
    return (

            <form >
                <MyInput type="text"
                         placeholder="Назва поста"
                         value={post.title}
                         onChange={e => setPost({...post, title: e.target.value})}
                />
                <MyInput value={post.body}
                         onChange={e => setPost({...post, body: e.target.value})}
                         type="text"
                         placeholder="Опис поста"/>
                <MyButton onClick={addNewPost}>Створити пост</MyButton>
            </form>

    );
};

export default PostForm;