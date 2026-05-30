import {useSelector} from "react-redux"
import type {RootState} from "../../features/store"


import {FaUser} from "react-icons/fa"

import {selectAllUsers} from "../../features/reducers/userSlice"
import type {IUser} from "../../types/IBlog"
import { Link } from "react-router-dom"
import CreateUser from "./CreateUser"
import DeleteUSer from "./DeleteUser";


export default function UsersList(){

    const users:IUser[] = useSelector(selectAllUsers)

    

    
    

    return(
        <div className="m-5 p-5 mt-20 ">
            <div className="flex">
                <h1 className="font-semibold text-xl">نویسندگان</h1>
                <CreateUser/>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-5">
                {users.map(item=>(
                         <div key={item.id} className="flex justify-between rounded border border-gray-500 bg-slate-300 p-2">
                            <div className="flex items-center justify-center rounded-full text-gray-200 bg-gray-500 w-12 h-12">
                                <FaUser/>
                            </div>
                            <div className="flex  items-center mr-3">
                                <p >
                                    <span>نام و نام خانوادگی: </span>
                                    <Link  to={{pathname:"/",search:`?userFilter=${item.fullname}`}} 
                                    className="hover:text-purple-500">{item.fullname}</Link>
                                </p>

                                
                            </div>
                            <DeleteUSer user={item}/>
     
                     </div>
                ))}
               
            </div>
        </div>
    )
    
}