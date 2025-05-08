import React, {  use, useEffect, useState} from 'react';
import { useLoaderData, useParams } from 'react-router';
import { valueContext } from '../mainLayout/MainLayout';
import Swal from 'sweetalert2';


const CardDetails = () => {
    const [disabled,setDisabled] =useState(false)
    const {balance, setBalance} = use(valueContext)
    const {id} = useParams();
    const data = useLoaderData()
    const singleData = data.find(data=>data.id==id)
    const {bill_type,icon,organization,amount,due_date} = singleData
    console.log(singleData)

    const [readList, setReadList] = useState([]);
    const [sort, setSort] = useState('');

    const handleSort = (type) => {
        setSort(type)
        if(type==="sonali bank"){
            const sortedByPage = [...readList].sort((a,b)=>a.totalPages-b.totalPages)
            setReadList(sortedByPage)
            console.log(sortedByPage)
        }
        if(type==="rupali bank"){
            const sortByRatings = [...readList].sort((a,b)=>a.rating-b.rating);
            setReadList(sortByRatings)
        }
    }

    const handlePayment = () => {

        setDisabled(true)
            setBalance(balance-amount)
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
                            title: "success you payment"
                        }); 

    }
    useEffect(() => {
            window.scrollTo(0, 0);
        }, []);
    
    return (


        <div className='px-14 md:flex-col'>
            <div className='lg:flex lg:gap-5 justify-around bg-gray-200 rounded '>
                <img className='w-96 h-50' src={icon} alt="" />
            <div className='pt-20 lg:flex lg:gap-7 gap-2 text-center py-5'>
            <h1  className=" font-bold">{organization}</h1>
                <h1>{bill_type}</h1>
            <h1 className='font-bold'>
            {amount}
            </h1>
            <h2>{due_date}</h2>
            <details className="dropdown">
        <summary className="btn m-1 text-white bg-linear-to-t from-sky-500 to-indigo-500">Bank:{sort}</summary>
            <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
            <li><a onClick={()=>handleSort('sonali bank')}>sonali bank</a></li>
                <li><a onClick={()=>handleSort('rupali bank')}>rupali bank</a></li>
            </ul>
        </details>
            {/* <button  onClick={handlePayment} disabled={disabled} type="button" className="flex items-center justify-center  p-3 font-semibold bg-green-400 text-black py-2 rounded">Pay Bill</button> */}

            <button onClick={handlePayment} disabled={disabled} type="button" className=" btn bg-green-400  font-semibold justify-end">Pay Bill</button>
            </div>
            </div>
        </div>
        
        // <div className='px-20 py-10'>
        //     <div className=" flex justify-between   bg-gray-200 rounded ">
        //     <img src={icon} alt="" className="w-[300px] " />
        //     <div className="  p-6 space-y-8">
        //         <div className="  space-y-2">
        //             <h2 className="text-6xl font-semibold tracking-wide">{organization}</h2>
        //             <h2 className="text-black">{bill_type}</h2>
        //             <h2 className="text-black font-bold">{amount}</h2>
        //             <h2 className="text-black">{due_date}</h2>
        //         </div>
        //         <details className="dropdown">
        //     <summary className="btn m-1 text-white bg-linear-to-t from-sky-500 to-indigo-500">Bank:{sort}</summary>
        //         <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
        //             <li><a onClick={()=>handleSort('sonali bank')}>sonali bank</a></li>
        //             <li><a onClick={()=>handleSort('rupali bank')}>rupali bank</a></li>
        //         </ul>
        // </details>
        //         <button  onClick={handlePayment} disabled={disabled} type="button" className="flex items-center justify-center w-full p-3 font-semibold bg-green-400 text-black py-2 rounded">Pay Bill</button>
        //     </div>
        // </div>
        // </div>
    );
};

export default CardDetails;