import About from "../pages/About";
import Posts from "../pages/Posts";
import PostPages from "../pages/PostPages";
import NotFound from "../pages/NotFound";
import Login from "../pages/Login";

export const PrivateRoutes=[
    {path:'/about',element:<About/>,exact:true},
    {path:'/posts',element:<Posts/>,exact:true},
    {path:'/posts/:id',element:<PostPages/>,exact:true},
    {path:'*',element:<NotFound/>,exact:true}
]
export const PublicRoutes=[
    {path:'/login',element:<Login/>,exact:true}
]