import axios  from "axios";
import type {IUser} from "../types/IBlog"

const SERVER_URL =  "http://localhost:9000"
export const getAllUser=()=>{
    const url = `${SERVER_URL}/users`
    return axios.get(url);
}

export const addUser=(user:IUser)=>{
    const url = `${SERVER_URL}/users/`
    return axios.post(url,user);
}

export const deleteUser=(userId:string)=>{
    // console.log(contactId)
    const url = `${SERVER_URL}/users/${userId}`
    return axios.delete(url);
}