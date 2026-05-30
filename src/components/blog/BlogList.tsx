import {useSelector,useDispatch} from "react-redux"
import {FaNewspaper} from "react-icons/fa"
import {useSearchParams } from "react-router-dom";
import type {EntityState} from "@reduxjs/toolkit"


import Blog from "./‌Blog"
import Spinner from "../Spinner"
import FilterByAuthorPost from "./FilterByAuthorPost";
import type { IUser } from "../../types/IBlog";
import {selectAllUsers} from "../../features/reducers/userSlice"
import {useGetBlogsQuery} from "../../api/apiSlice"
import { useMemo } from "react";
export default function BlogList(){

    const { data: blogs=[], error, isLoading,isSuccess,isError } = useGetBlogsQuery(undefined); 
    

    const allUsers = useSelector(selectAllUsers)
    
    const [searchParams,setSearchParams] = useSearchParams()
    
    
    const userSelected:IUser = allUsers.find(user=>(user.fullname==searchParams.get("userFilter")))
    let filteredBlogs =
        searchParams.get("userFilter") === null || searchParams.get("userFilter")==="all"
            ? blogs
            : blogs.filter((item) => item.user == userSelected?.id
                )  
    const sortedBlogs = useMemo(()=>{
        const sortedBlogs = filteredBlogs.slice().
        sort((a,b)=>b.date.localeCompare(a.date))
        return sortedBlogs
    },[filteredBlogs])  
    


    
    let renderBlogs= null
    
    if(isSuccess){
        renderBlogs = sortedBlogs.map(item=>(
            
                <Blog key={item.id} blogItem={item}></Blog>
        ))
    }
    else if(isLoading){
        renderBlogs = <Spinner/>
    }
    else if(isError){
        renderBlogs = <div className="flex justify-center text-red-500 bg-red-200 rounded border border-red-500 p-3">خطایی پیش آمد</div>
    }
     
    function filterPost(userFullName){
        setSearchParams({"userFilter":userFullName})
        
    }

    return(
    <>

    <div className="p-5 m-5 bg-slate-100 rounded">
        <div className="flex justify-between ">
            <div className="flex items-center text-xl font-semibold">
                <span className="ml-2 w-6 h-6 inline-block align-middle">
                    <FaNewspaper ></FaNewspaper>
                </span>
                <span className="text-heading ">پست های اخیر</span>
                
            </div>
            <FilterByAuthorPost filterPostHandler={filterPost}/>
        </div>
        
        {/* <div className="h-1 w-full bg-gradient-to-r from-pink-400 to-purple-500"></div> */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-10">
        {renderBlogs}

        </div>
    
    </div>
    
    </>
    )


    
}