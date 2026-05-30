import {useSelector} from "react-redux"
import type {RootState} from "../../features/store"
import {selectUserById} from "../../features/reducers/userSlice"
import type { IUser } from "../../types/IBlog"
 
export default function ShowAuthor({userId}){
    
    const author:IUser = useSelector((state:RootState)=>selectUserById(state,userId)  )    
    return(
        author?
        <span>{author.fullname}</span>:<span>نویسنده ناشناس</span>
    ) 

}