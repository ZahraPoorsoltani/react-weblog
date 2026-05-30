
import {ToastContainer} from "react-toastify"
import {Outlet} from "react-router-dom"
import Navbar from "../components/Navbar"


export default function MainLayout(){
    return(
        <>
        <ToastContainer   position="top-center"
                autoClose={5000}

                rtl={true}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="colored"
            />
            <Navbar></Navbar>
            
            <Outlet></Outlet>
        </>
    )


}