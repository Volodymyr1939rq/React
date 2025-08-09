import React, {useContext} from 'react';
import {Route, Routes} from "react-router-dom";
import {PrivateRoutes,PublicRoutes} from "../router/Router";
import {Navigate} from "react-router";
import {AuthContext} from "../context";
import Loader from "../UI/loader/loader";


const AppRouter = () => {
  const {isAuth,isLoading}=useContext(AuthContext)
  if(isLoading){
      return <Loader/>
  }
    return (
        isAuth
        ?<Routes>
                {PrivateRoutes.map(route=>
                    <Route
                        exact={route.exact}
                        path={route.path}
                        element={route.element}
                        key={route.path}
                    >
                    </Route>
                )}
            </Routes>
        :
            <Routes>
                {PublicRoutes.map(route=>
                    <Route
                        exact={route.exact}
                        path={route.path}
                        element={route.element}
                        key={route.path}
                    >
                    </Route>
                )}
                <Route path="*" element={<Navigate to="/login" replace />}/>
            </Routes>
    );
};

export default AppRouter;