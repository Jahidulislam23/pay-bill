import React, { use, useContext } from 'react';
import { valueContext } from './mainLayout/MainLayout';
import { Navigate, useLocation } from 'react-router';
import Loadig from './Loading/Loadig';

const PrivateRoute = ({children}) => {
    const {user} = useContext(valueContext)
    const {loading, setLoading} =use(valueContext)
    console.log(user)
    const location = useLocation()
    // console.log(location.pathname)
    // if(!user){
    //     return <Navigate to='/signin' state={location.pathname}></Navigate>
    // }
    // return children
    if(loading){
            <Loadig></Loadig>
        }
    if(user){
        setLoading()
        return children
    }
    return <Navigate to='/signin' state={{from:location}}></Navigate>
};

export default PrivateRoute;