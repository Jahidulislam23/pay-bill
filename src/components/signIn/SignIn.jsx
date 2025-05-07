// import { signInWithEmailAndPassword } from 'firebase/auth';
import React, { useContext, useEffect } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router';
// import { auth } from '../../Firebase/Firebase.config';
import { valueContext } from '../mainLayout/MainLayout';
import Swal from 'sweetalert2';
// import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
// import { auth } from '../../Firebase/Firebase.config';

const SignIn = () => {
    useEffect(() => {
            window.scrollTo(0, 0);
          }, []);

    const {handleLogin,setUser,googleSignIn} = useContext(valueContext) || {};
    
    const location = useLocation()
    console.log(location.state)
    const navigate = useNavigate()
    
    const handleGoogleSignIn = () => {
        console.log("google sing in ")

        googleSignIn()
        .then(result=>{
            console.log(result)
        })
        .catch(error=>{
            console.log(error)
        })
        
    }
    const handleSubmit =(e)=>{
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        if(password.length < 6){
            const Toast = Swal.mixin({
                toast: true,
                position: "top-end",
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
                didOpen: (toast) => {
                  toast.onmouseenter = Swal.stopTimer;
                  toast.onmouseleave = Swal.resumeTimer;
                }
              });
              Toast.fire({
                icon: "error",
                title: "passWord must be euqal or greater then 6"
              });
            return
        }
        if(!/[a-z]/.test(password)){
          
            const Toast = Swal.mixin({
                toast: true,
                position: "top-end",
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
                didOpen: (toast) => {
                  toast.onmouseenter = Swal.stopTimer;
                  toast.onmouseleave = Swal.resumeTimer;
                }
              });
              Toast.fire({
                icon: "error",
                title: "password must be contain lest one lower case letter"
              });
            return
        }
        if(!/[A-Z]/.test(password)){
            const Toast = Swal.mixin({
                toast: true,
                position: "top-end",
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
                didOpen: (toast) => {
                  toast.onmouseenter = Swal.stopTimer;
                  toast.onmouseleave = Swal.resumeTimer;
                }
              });
              Toast.fire({
                icon: "error",
                title: "password must be contain lest one upper case letter"
              });
            return
        }
        handleLogin(email,password)

        .then(result=>{
            console.log(result)
            const currentUser = result.user
            setUser(currentUser)
            console.log(currentUser)
            navigate(location?.state?.from?.pathname || "/")
            
        })
        .catch(error=>{
            console.log(error)
        })

    }
    

    return (
        <div className="w-full max-w-md p-4 rounded-md mx-auto mt-[50px] shadow sm:p-8 bg-gray-100 text-gray-800">
	<h2 className="mb-3 text-3xl font-semibold text-center">Login to your account</h2>
	
	<form onSubmit={handleSubmit} noValidate="" action="" className="space-y-8">
		<div className="space-y-4">
			<div className="space-y-2">
				<label htmlFor="email" className="block text-sm">Email address</label>
				<input type="email" name="email" id="email" placeholder="leroy@jenkins.com" className="w-full px-3 py-2 border rounded-md dark:border-gray-300 dark:bg-gray-50 dark:text-gray-800 focus:dark:border-violet-600" />
			</div>
			<div className="space-y-2">
				<div className="flex justify-between">
					<label htmlFor="password" className="text-sm">Password</label>
					<a rel="noopener noreferrer" href="#" className="text-xs hover:underline dark:text-gray-600">Forgot password?</a>
				</div>
				<input type="password" name="password" id="password" placeholder="*****" className="w-full px-3 py-2 border rounded-md dark:border-gray-300 dark:bg-gray-50 dark:text-gray-800 focus:dark:border-violet-600" />
			</div>
		</div>
		<button type="submit" className="w-full px-8 py-3 font-semibold rounded-md bg-violet-600 text-white">Sign in</button>

        <div className="flex items-center w-full my-4">
		<hr  className="w-full dark:text-gray-600" />
		<p className="px-3 dark:text-gray-600">OR</p>
		<hr  className="w-full dark:text-gray-600" />
	</div>
        <div className="my-6 space-y-4">
		<button aria-label="Login with Google" type="button" className="flex items-center justify-center w-full p-4 space-x-4 border rounded-md focus:ring-2 focus:ring-offset-1 dark:border-gray-600 focus:dark:ring-violet-600">
			<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" className="w-5 h-5 fill-current">
				<path d="M16.318 13.714v5.484h9.078c-0.37 2.354-2.745 6.901-9.078 6.901-5.458 0-9.917-4.521-9.917-10.099s4.458-10.099 9.917-10.099c3.109 0 5.193 1.318 6.38 2.464l4.339-4.182c-2.786-2.599-6.396-4.182-10.719-4.182-8.844 0-16 7.151-16 16s7.156 16 16 16c9.234 0 15.365-6.49 15.365-15.635 0-1.052-0.115-1.854-0.255-2.651z"></path>
			</svg>
			<h1 onClick={handleGoogleSignIn}>Login with Google</h1>
		</button>
	</div>
        <div>
        <p className="px-6 text-sm text-center dark:text-gray-600">Allready have an account yet?
                        <NavLink to='/signup' rel="noopener noreferrer" href="#" className="hover:underline text-red-600">Register</NavLink>
                    </p>
        </div>
	</form>
</div>
    );
};

export default SignIn;