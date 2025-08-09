import React, {useEffect, useRef, useState} from 'react';
import PostService from "../API/PostService";
import {useFetching} from "../hooks/useFetching";
import {usePosts} from "../hooks/usePosts";
import {getPageCount} from "../utils/pages";
import MyButton from "../UI/button/MyButton";
import MyModal from "../UI/Modal/MyModal";
import PostForm from "../countercomponent/PostForm";
import PostFilter from "../countercomponent/PostFilter";
import PostList from "../countercomponent/PostList";
import Pagination from "../UI/pagination/pagination";
import Loader from "../UI/loader/loader";
import {useObserver} from "../hooks/useObserver";
import MySelect from "../UI/Select/MySelect";


function Posts() {
    const [posts,setPosts]=useState([])
    const [filter,setFilter]=useState({sort:'',query:''})
    const [modal,setModal]=useState(false)
    const [totalPages,setTotalPages]=useState(0)
    const [limit,setLimit]=useState(10)
    const [page,setPage]=useState(1)
    const lastElement=useRef()
    const sortedSearchPosts=usePosts(posts,filter.sort,filter.query)
    const [fetchPosts,isPostLoading,postError]=useFetching(async (limit,page)=>{
        const response = await PostService.getAll(limit,page)
        setPosts([...posts,...response.data])
        const totalCount=parseInt(response.headers['x-total-count'],10);
        const calculatedPages=getPageCount(totalCount,limit)
        setTotalPages(calculatedPages)
    })

    useObserver(lastElement,page<totalPages,isPostLoading,()=>{
        setPage(page+1);
    })

    useEffect(()=>{
        fetchPosts(limit,page)
    },[page,limit])

    const removePost=(post)=>{
        setPosts(posts.filter((p)=>p.id!==post.id))
    }
    const createPost=(newPost)=>{
        setPosts([...posts,newPost])
        setModal(false)
    }
    const changePages=(page)=>{
        setPage(page)
    }
    return (
        <div className="App">
            <button onClick={()=>fetchPosts(limit,page)}>GET POSTS</button>
            <MyButton style={{marginTop:'30px'}} onClick={()=>setModal(true)}>
                Створити користувача
            </MyButton>
            <MyModal visible={modal} setVisible={setModal}>
                <PostForm create={createPost}/>
            </MyModal>
            <hr style={{margin:'15px 0'}}/>
            <PostFilter filter={filter} setFilter={setFilter}/>
            {postError &&
                <h1>Виникла помилка</h1>
            }
            <MySelect value={limit}
                      onChange={value=>setLimit(value)}
                      defaultValue='Кількість постів на сторінці'
                      options={[
                          {value:5,name:'5'},
                          {value:10,name:'10'},
                          {value:25,name:'25'},
                          {value:-1,name:'Показати все'}
                      ]}
                      />
            <PostList remove={removePost} posts={sortedSearchPosts} title="Списки про JS"/>
            <div ref={lastElement}
                 style={{height:20,background:"none"}}></div>
            {isPostLoading &&
                <div style={{display:'flex',justifyContent:'center',alignItems:'center'}}><Loader/></div>

            }
            <Pagination page={page}
                        changePage={changePages}
                        totalPages={totalPages}
            />

        </div>
    );
}

export default Posts;
