import axios  from "axios";
import type {IBlog} from "../types/IBlog"

const SERVER_URL =  "http://localhost:9000"



export const getAllBlogs=()=>{
    const url = `${SERVER_URL}/blogs`
    return axios.get(url);
}


export const getBlog=(blogId:string)=>{
    const url = `${SERVER_URL}/blogs/${blogId}`
    return axios.get(url);
}

export const addBlog=(blog:IBlog)=>{
    const url = `${SERVER_URL}/blogs/`
    return axios.post(url,blog);
}

export const updateBlog=(blog:IBlog,blogId:string)=>{
    const url = `${SERVER_URL}/blogs/${blogId}`
    return axios.put(url,blog);
}

export const deleteBlog=(blogId:string)=>{
    // console.log(contactId)
    const url = `${SERVER_URL}/blogs/${blogId}`
    return axios.delete(url);
}