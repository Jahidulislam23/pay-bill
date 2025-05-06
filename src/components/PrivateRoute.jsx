import React, { useContext } from 'react';
import { valueContext } from './mainLayout/MainLayout';
import { Navigate, useLocation } from 'react-router';

const PrivateRoute = ({children}) => {
    const {user} = useContext(valueContext)
    console.log(user)
    const location = useLocation()
    // console.log(location.pathname)
    // if(!user){
    //     return <Navigate to='/signin' state={location.pathname}></Navigate>
    // }
    // return children
    if(user && user.email){
        return children
    }
    return <Navigate to='/signin' state={{from:location}}></Navigate>
};

export default PrivateRoute;