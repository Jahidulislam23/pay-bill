import React, { useContext, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router';
import { valueContext } from '../mainLayout/MainLayout';
import { updateProfile } from 'firebase/auth';
import { auth } from '../../Firebase/Firebase.config';
import Swal from 'sweetalert2';

const SignUp = () => {
    
    useEffect(() => {
            window.scrollTo(0, 0);
          }, []);
    const {handleSignUp,handleLogOut,setUser} = useContext(valueContext)
    const navigate = useNavigate()
    const handleSubmit = (e) => {
        e.preventDefault()
        const displayName = e.target.fullname.value;
        const email =e.target.email.value;
        const password = e.target.password.value;
        const photoURL =e.target.photoURL.value;
        const confirmPassword = e.target.confirmPassword.value;
        // console.log(fullname,email,password,photoURL,confirmPassword)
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
        if(password !==confirmPassword){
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
                           title: "password and confirm Password must be same"
                         });
           return
       }

        handleSignUp(email,password)

        .then(result=>{
            const user = result.user
            console.log(user)
            handleLogOut()
            navigate('/')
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
                            icon: "success",
                            title: "You register successfully"
                          });
            updateProfile(auth.currentUser,{displayName,photoURL})
            .then(()=>{
                setUser({...user,displayName,photoURL})
            })
        })
        .catch(error=>{
            console.log(error)
        })
        
    }
    return (
        <div className="flex flex-col  max-w-md p-6 rounded-md mx-auto mt-[100px] sm:p-10 bg-gray-100 text-black">
	<div className="mb-8 text-center">
		<h1 className="my-3 text-4xl font-bold">Register</h1>
		<p className="text-sm text-black">Register to access your account</p>
	</div>
	<form onSubmit={handleSubmit} noValidate="" action="" className="space-y-12">
		<div className="space-y-4">
			<div>
				<label htmlFor="fullname" className="block mb-2 text-sm">Full Name</label>
				<input type="fullname" name="fullname" id="fullname" placeholder="fullname" className="w-full px-3 py-2 border rounded-md dark:border-gray-300 dark:bg-gray-50 text-black" />
			</div>
            <div>
            <div className="flex justify-between mb-2">
					<label htmlFor="photoURL" className="text-sm">Photo URL</label>
					
				</div>
				<input type="photoURL" name="photoURL" id="photoURL" placeholder="photoURL" className="w-full px-3 py-2 border rounded-md dark:border-gray-300 dark:bg-gray-50 text-black" />
			</div>
			<div>
				<label htmlFor="email" className="block mb-2 text-sm">Email address</label>
				<input type="email" name="email" id="email" placeholder="email" className="w-full px-3 py-2 border rounded-md dark:border-gray-300 dark:bg-gray-50 text-black" />
			</div>
			<div>
				<div className="flex justify-between mb-2">
					<label htmlFor="password" className="text-sm">Password</label>
				</div>
				<input type="password" name="password" id="password" placeholder="password" className="w-full px-3 py-2 border rounded-md dark:border-gray-300 dark:bg-gray-50 text-black" />
			</div>
			<div>
				<div className="flex justify-between mb-2">
					<label htmlFor="confirmPassword" className="text-sm"> confirm Password</label>
				</div>
				<input type="confirmPassword" name="confirmPassword" id="confirmPassword" placeholder="confirmPassword" className="w-full px-3 py-2 border rounded-md dark:border-gray-300 dark:bg-gray-50 text-black" />
			</div>
			
		</div>
		<div className="space-y-2">
			<div>

                <button type="submit" className="w-full px-8 py-3 font-semibold rounded-md bg-violet-600 text-gray-50">Register</button> 
			</div>
			<p className="px-6 text-sm text-center dark:text-gray-600">Don't have an account yet?
				<NavLink to='/signin' rel="noopener noreferrer" href="#" className="hover:underline text-red-600">Sign in</NavLink>
			</p>
		</div>
	</form>
</div>
    );
};

export default SignUp;