import React, { useContext } from 'react';
import { valueContext } from './mainLayout/MainLayout';
import { Navigate, useLocation } from 'react-router';
import Loading from './Loading/Loading';

const PrivateRoute = ({children}) => {
    const {user,loading, setLoading} = useContext(valueContext)
    console.log(user,loading)
    const location = useLocation()
    // console.log(location.pathname)
    // if(!user){
    //     return <Navigate to='/signin' state={location.pathname}></Navigate>
    // }
    // return children
    if(loading && !user){
        
            return <Loading></Loading>
        }
    if(user){
        // setLoading()
        return children
    }
    return <Navigate to='/signin' state={{from:location}}></Navigate>
};

export default PrivateRoute;