import React, {  useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import { toast } from 'react-toastify';
// import { valueContext } from '../mainLayout/MainLayout';


const CardDetails = () => {
    const {id} = useParams();
    const data = useLoaderData()
    // const {balance, setBalance} = useContext(valueContext)
    const singleData = data.find(data=>data.id==id)
    const {bill_type,icon,organization,amount,due_date} = singleData
    console.log(singleData)
    // console.log(id)
    
    const [paid ,setPaid] = useState(false)
    console.log(paid)
    const handlePayment = (amount) => {
        const _currentBalance = localStorage.getItem("balance")
        if(paid)return toast.success("Already paid")
            if(_currentBalance){
                const currentBalance = Number(_currentBalance);
                if(currentBalance < amount) toast.error("payment failed")
                    const newBalance = currentBalance - Number(amount)
                localStorage.setItem("balance",newBalance)
                setPaid(true)
                toast.success("payment successfully")
            }
            else{
                localStorage.getItem("balance",10000 - Number(amount));
                setPaid(true)
                toast.success("payment successfully")
            }
    }

    // const handlePayBill = (e) => {
    //     e.preventDefault()
    //     // balance(null)
    //     setBalance(10000)
    // }
    useEffect(() => {
        // setBalance((prev) => prev - amount.amount);
            window.scrollTo(0, 0);
          }, []);
    
    return (
        
        <div>
            {/* <div className='hidden'>
                <Navbar></Navbar>
            </div> */}
            <div className=" flex  px-20 justify-center w-full  rounded-md shadow-md">
            <img src={icon} alt="" className="w-[300px] " />
            <div className="  justify-between p-6 space-y-8">
                <div className="space-y-2">
                    <h2 className="text-6xl font-semibold tracking-wide">{organization}</h2>
                    <h2 className="text-gray-800">{bill_type}</h2>
                    <h2 className="text-gray-800">{amount}</h2>
                    <h2 className="text-gray-800">{due_date}</h2>
                </div>
                <button onClick={()=>handlePayment(amount)}  type="button" className="flex items-center justify-center w-full p-3 font-semibold bg-green-400 text-black py-2 rounded">Pay Bill</button>
            </div>
        </div>
        </div>
    );
};

export default CardDetails;