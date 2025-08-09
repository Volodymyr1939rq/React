import React, {useContext} from 'react';
import MyInput from "../UI/input/MyInput";
import MyButton from "../UI/button/MyButton";
import {AuthContext} from "../context";
import {useNavigate} from "react-router";

const Login = () => {
    const {isAuth,setIsAuth}=useContext(AuthContext)
    const navigate=useNavigate()
    const login=event=>{
        event.preventDefault();
        setIsAuth(true)
        navigate('/posts')
        localStorage.setItem('auth','true')
    }
    return (
        <div>
           <h1 style={{textAlign:"center"}}>Сторінка для логіна</h1>
            <form onSubmit={login}>
                <MyInput type='text' placeholder='введіть логін'/>
                <MyInput type='password' placeholder='введіть пароль'/>
                <MyButton>Увійти</MyButton>
            </form>
        </div>
    );
};

export default Login;