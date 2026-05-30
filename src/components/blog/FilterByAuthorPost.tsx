import{useSearchParams} from "react-router-dom"
import type { IUser } from "../../types/IBlog";
import {useSelector} from "react-redux"

import {selectAllUsers} from "../../features/reducers/userSlice"

export default function FilterByAuthorPost({filterPostHandler}:
    {filterPostHandler:(userId:string)=>void}){
    const allUsers:IUser[] = useSelector(selectAllUsers)
    
    const [searchParams,setSearchParams] = useSearchParams()
    const userSelected:IUser|null = searchParams.get("userFilter")?
        allUsers.find(user=>(user.fullname==searchParams.get("userFilter"))):null
    
    
    
    return(
        <div className="relative">
                <select defaultValue={userSelected?userSelected.fullname:"all"} className="block appearance-none w-full border border-gray-400 text-gray-700 py-3 px-4 pr-8 rounded leading-tight focus:outline-purple-600 focus:bg-white focus:border-gray-500"  name="user"
                    onChange={(e)=>filterPostHandler(e.target.value)}>
                    <option value={"all"}>همه نویسنده ها</option>
                    {allUsers.length>0 && allUsers.map((item)=>(
                            <option key={item.id} value={item.fullname} >{item.fullname}</option>
                    ))}
                    
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                </div>
            </div>
    )
} 