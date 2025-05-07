import { createBrowserRouter } from "react-router";
import Home from "../components/Pages/Home";
import MainLayout from "../components/mainLayout/MainLayout";
import Bills from "../components/Pages/Bills";
import Profile from "../components/Pages/Profile";
import CardDetails from "../components/Pages/CardDetails";
import SignIn from "../components/signIn/SignIn";
import SignUp from "../components/SignUp/SignUp";
import PrivateRoute from "../components/PrivateRoute";
import UpDateProfile from "../components/Pages/UpDateProfile";
import Loading from "../components/Loading/Loading";


const router = createBrowserRouter([
    {
        path:'/',
        Component:MainLayout,
        children:[
            {
                path:'/',
                Component:Home,
                
            },
            {
                path:'/bills',

                element:<PrivateRoute><Bills></Bills></PrivateRoute>,
                loader:()=>fetch('/data.json'),
                hydrateFallbackElement:<Loading></Loading>
            },
            {
                path:'/profile',
                element:<PrivateRoute><Profile></Profile></PrivateRoute>,
                hydrateFallbackElement:<Loading></Loading>,
                
            },
            {
                path:'/updateProfile',
                element:<UpDateProfile></UpDateProfile>,
                hydrateFallbackElement:<Loading></Loading>,
            },
            {
                path:'/signin',
                Component:SignIn,
                hydrateFallbackElement:<Loading></Loading>,
            },
            {
                path:'/signup',
                Component:SignUp,
                hydrateFallbackElement:<Loading></Loading>,
            },
            {
                path:'/cardDetails/:id',
                Component:CardDetails,
                loader:()=>fetch('/data.json'),
                hydrateFallbackElement:<Loading></Loading>,
            },
            
        ]
    }
]);


export default router;