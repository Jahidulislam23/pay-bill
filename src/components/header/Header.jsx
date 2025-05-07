import React, { use, useContext, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router';
import { valueContext } from '../mainLayout/MainLayout';
// import ImgIcon from '../../assets/woman-desk-with-laptop-credit-card.jpg'

const Header = () => {
    const {handleLogOut} = useContext(valueContext)
    const { balance } = useContext(valueContext);
    // const [_currentBill,setCurrentBill] = useState(10000)
    useEffect(() => {
        // if(open ||!open){
        //     const _currentBills = localStorage.getItem("balance");
        //     if(_currentBills){
        //         setCurrentBill(Number(_currentBills));
        //     }
        //     else{
        //         setCurrentBill(10000);
        //         localStorage.setItem("balance",10000)
        //     }
        // }
        window.scrollTo(0, 0);
      }, []);
    const navigate = useNavigate();
    const {user} = use(valueContext);
    console.log(user)
    
    const isUserExist = !!user
    return (
        <div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <NavLink className={({isActive})=>isActive? ' text-blue-500' : ''} to='/' rel="noopener noreferrer" href="#" >Home</NavLink>
        <NavLink className={({isActive})=>isActive? ' text-blue-500' : ''}  to='/bills' rel="noopener noreferrer" href="#" >Bills</NavLink>
        <NavLink className={({isActive})=>isActive? ' text-blue-500' : ''} to='/profile' rel="noopener noreferrer" href="#" >Profile</NavLink>
      </ul>
    </div>
    <a className="btn btn-ghost text-xl">Pay Bills</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1 gap-4">
    <NavLink className={({isActive})=>isActive? ' text-blue-500' : ''} to='/' rel="noopener noreferrer" href="#" >Home</NavLink>
        <NavLink className={({isActive})=>isActive? ' text-blue-500' : ''}  to='/bills' rel="noopener noreferrer" href="#" >Bills</NavLink>
        <NavLink className={({isActive})=>isActive? ' text-blue-500' : ''} to='/profile' rel="noopener noreferrer" href="#" >Profile</NavLink>
    </ul>
  </div>
  {/* <h2><img src={ImgIcon} alt="" className="w-12 h-12 rounded-full " /></h2> */}
  <div className="navbar-end gap-3">
    {
                    isUserExist ? <>   <div className="dropdown">
                    <div tabIndex={0} className="">
                      {/* <svg img src={ImgIcon} className="w-12 h-12 rounded-full " fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg> */}
                    <img src= {user.photoURL} alt="" referrerPolicy="no-referrer" className="w-12 h-12 rounded-full " />
                    </div>
                    <ul
                      tabIndex={0}
                      className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-7 w-40 p-2 shadow">
                        <h2>{user.displayName}</h2>
                      <h1>{user.email}</h1>

                      <h1 className='text-2xl font-bold'>{balance}</h1>

                      <NavLink className={({isActive})=>isActive? ' text-blue-500' : ''} to='/profile' rel="noopener noreferrer" href="#" >Profile</NavLink>
                      <button onClick={handleLogOut} className={({isActive})=>isActive? ' text-white bg-blue-500' : ''} >Logout</button>
                    </ul>
                  </div> </> :<>
                    <button onClick={()=>navigate("/signup")}  className="bg-green-400 text-black w-20 py-2 rounded">Register</button>
                    <button onClick={()=>navigate("/signin")} className="bg-green-400 text-black w-20 py-2 rounded">Login</button>
                    
                    </>
                    
                }
  </div>
</div>
    );
};

export default Header;