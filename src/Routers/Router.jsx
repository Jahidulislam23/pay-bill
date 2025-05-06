import { createBrowserRouter } from "react-router";
import Home from "../components/Pages/Home";
import MainLayout from "../components/mainLayout/MainLayout";
import Bills from "../components/Pages/Bills";
import Profile from "../components/Pages/Profile";
// import Loadig from "../components/Loading/Loadig";
import CardDetails from "../components/Pages/CardDetails";
import SignIn from "../components/signIn/SignIn";
import SignUp from "../components/SignUp/SignUp";
import PrivateRoute from "../components/PrivateRoute";
import UpDateProfile from "../components/Pages/UpDateProfile";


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
                // Component:Bills,
                element:<PrivateRoute><Bills></Bills></PrivateRoute>,
                loader:()=>fetch('/data.json'),
                hydrateFallbackElement:<p>Loading.......</p>
            },
            {
                path:'/profile',
                element:<PrivateRoute><Profile></Profile></PrivateRoute>,
                
            },
            {
                path:'/updateProfile',
                element:<UpDateProfile></UpDateProfile>
            },
            {
                path:'/signin',
                Component:SignIn,
            },
            {
                path:'/signup',
                Component:SignUp,
            },
            {
                path:'/cardDetails/:id',
                Component:CardDetails,
                loader:()=>fetch('/data.json'),
            },
            
        ]
    }
]);


export default router;