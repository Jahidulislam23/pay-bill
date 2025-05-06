// import React, { use, useContext } from 'react';
// import { NavLink, useNavigate } from 'react-router';
// import { valueContext } from '../mainLayout/MainLayout';
// import ImgIcon from '../../assets/woman-desk-with-laptop-credit-card.jpg'

// const Navbar = () => {
//     const {handleLogOut} = useContext(valueContext)
        
//     const navigate = useNavigate();
//     const {user} = use(valueContext);
    
//     const isUserExist = !!user
//     // console.log(isUserExist)
//     return (
//         <header className="p-4 bg-gray-100 text-gray-800">
// 	<div className="container flex justify-between  mx-auto">
//     <a rel="noopener noreferrer"  aria-label="Back to homepage" className="flex items-center p-2">
//         <h2 className='font-bold'>Pay Bills</h2>
// 		</a>
// 		<ul className="items-stretch hidden space-x-3 lg:flex pt-3">
// 			<li className="flex">
// 				<NavLink className={({isActive})=>isActive? ' text-blue-500' : ''} to='/' rel="noopener noreferrer" href="#" >Home</NavLink>
// 			</li>
// 			<li className="flex">
// 				<NavLink className={({isActive})=>isActive? ' text-blue-500' : ''}  to='/bills' rel="noopener noreferrer" href="#" >Bills</NavLink>
// 			</li>
// 			<li className="flex">
// 				<NavLink className={({isActive})=>isActive? ' text-blue-500' : ''} to='/profile' rel="noopener noreferrer" href="#" >Profile</NavLink>
// 			</li>
			
// 		</ul>
// 		<div className=" gap-3 items-center flex-shrink-0 hidden lg:flex">
//             {
//                 isUserExist ? <> <img className="w-12 h-12 rounded-full " src={ImgIcon} alt="" /> <h1 className='text-2xl font-bold'>10000</h1> <button onClick={handleLogOut}  className="bg-green-400 text-black w-20 py-2 rounded">Logout</button></> :<>
//                 <button onClick={()=>navigate("/signin")} className="bg-green-400 text-black w-20 py-2 rounded">Login</button>
//                 <button onClick={()=>navigate("/signup")}  className="bg-green-400 text-black w-20 py-2 rounded">Register</button>
//                 </>
                
//             }
//             {/* {
//                 isUserExist ? <> <div className="dropdown">
//                 <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
//                   <svg xmlns={ImgIcon} className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
//                 </div>
//                 <ul
//                   tabIndex={0}
//                   className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
//                   <li><a>Item 1</a></li>
//                   <li>
//                     <a>Parent</a>
//                     <ul className="p-2">
//                       <li><a>Submenu 1</a></li>
//                       <li><a>Submenu 2</a></li>
//                     </ul>
//                   </li>
//                   <li><a>Item 3</a></li>
//                 </ul>
//               </div></> : <><button onClick={()=>navigate("/signin")} className="bg-green-400 text-black w-20 py-2 rounded">Login</button>
//               <button onClick={()=>navigate("/signup")}  className="bg-green-400 text-black w-20 py-2 rounded">Register</button></>
//             } */}
            
//             {/* <button onClick={()=>navigate("/signup")}  className="bg-green-400 text-black w-20 py-2 rounded">Register</button>
//             {user ? <button onClick={()=>navigate("/signin")} className="bg-green-400 text-black w-20 py-2 rounded">Login</button> : 
//             <button onClick={handleLogOut} className="bg-green-400 text-black w-20 py-2 rounded">LogOut</button>} */}
                
            
			
			
// 		</div>
// 		<button className="p-4 lg:hidden">
// 			<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6 dark:text-gray-800">
// 				<path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"><ul className="items-stretch hidden space-x-3 lg:flex pt-3">
// 			<li className="flex">
// 				<NavLink className={({isActive})=>isActive? ' text-blue-500' : ''} to='/' rel="noopener noreferrer" href="#" >Home</NavLink>
// 			</li>
// 			<li className="flex">
// 				<NavLink className={({isActive})=>isActive? ' text-blue-500' : ''}  to='/bills' rel="noopener noreferrer" href="#" >Bills</NavLink>
// 			</li>
// 			<li className="flex">
// 				<NavLink className={({isActive})=>isActive? ' text-blue-500' : ''} to='/profile' rel="noopener noreferrer" href="#" >Profile</NavLink>
// 			</li>
			
// 		</ul></path>
// 			</svg>
            
// 		</button>
// 	</div>
// </header>
//     );
// };

// export default Navbar;