import React, { createContext, useEffect, useState } from 'react';

import { Outlet } from 'react-router';
import Footer from '../Footer/Footer';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import { auth } from '../../Firebase/Firebase.config';
import Header from '../header/Header';
export const valueContext = createContext();
const MainLayout = () => {
    const provider = new GoogleAuthProvider
    const [user,setUser]= useState(null)
    const [loading, setLoading] = useState(true)

    const [balance, setBalance] = useState(10000);

    // console.log(setUser)
    //   updateProfile({name,photoURL})
    const googleSignIn = ()=>{
        setLoading(true)
        return signInWithPopup(auth,provider)
    }
    const handleLogin =(email,password)=>{
        setLoading(true)
        return signInWithEmailAndPassword(auth,email,password)
        
    }
    const handleSignUp = (email,password) =>{
        setLoading(true)
        return createUserWithEmailAndPassword(auth,email,password)
        
    }

    const handleLogOut = () =>{
        setLoading(true)
        signOut(auth).then(()=>{
            setUser(null)
        })
        .catch(error=>{
            console.log(error)
        })
        setLoading(false)
    }

    
    useEffect(()=>{

            const unsubscribe = onAuthStateChanged(auth,(currentUser)=>{
                console.log(currentUser)
                setUser(currentUser)
                setLoading(false)
                
                // if(user){
                //     const uid= user.uid
                // }
                // else{

                // }
            })
            return ()=>{
                unsubscribe()
            }


    },[])
    console.log(user)
    const contextValue = {
        handleLogin,
        handleSignUp,
        setUser,
        user,
        handleLogOut,
        googleSignIn,
        balance,
        setBalance,
        loading, 
        setLoading
        
    }
    return (
        <div>
            <valueContext.Provider value={contextValue}>
            {/* <Navbar></Navbar> */}
            <div className='px-10 pt-4'>
            <Header></Header>
            </div>
            <Outlet></Outlet>
            </valueContext.Provider>
            <div className='py-10 px-10'>
                <Footer></Footer>
            </div>
        </div>
    );
};

export default MainLayout;