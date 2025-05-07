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
    const [loading, setLoading] = useState()

    const [balance, setBalance] = useState(10000);

    // console.log(setUser)
    //   updateProfile({name,photoURL})
    const googleSignIn = ()=>{
        return signInWithPopup(auth,provider)
    }
    const handleLogin =(email,password)=>{
        return signInWithEmailAndPassword(auth,email,password)
        
    }
    const handleSignUp = (email,password) =>{
        return createUserWithEmailAndPassword(auth,email,password)
        
    }

    const handleLogOut = () =>{
        signOut(auth).then(()=>{
            setUser(null)
        })
        .catch(error=>{
            console.log(error)
        })
    }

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
    useEffect(()=>{

            const unsubscribe = onAuthStateChanged(auth,(currentUser)=>{
                console.log(currentUser)
                setUser(currentUser)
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
    return (
        <div>
            <valueContext.Provider value={contextValue}>
            {/* <Navbar></Navbar> */}
            <div className='px-10 pt-4'>
            <Header></Header>
            </div>
            <Outlet></Outlet>
            </valueContext.Provider>
            <div className='py-10'>
                <Footer></Footer>
            </div>
        </div>
    );
};

export default MainLayout;