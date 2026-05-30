import {FaThumbsUp,FaHeart,FaRocket,FaEye,} from "react-icons/fa"
import {useDispatch} from "react-redux"
import {blogReactionsAdded} from "../../features/reducers/blogSlice"
import type {IBlog} from "../../types/IBlog"
const reactionEmoji ={
    like:<FaThumbsUp/>,
    heart:<FaHeart/>,
    rocket:<FaRocket/>,
    eyes:<FaEye/>
}

export default function ReactionButtons({blog}:{blog:IBlog}){
    const dispatch = useDispatch()

    return (Object.keys(reactionEmoji).map((key) => (
        <button key={key} onClick={()=>dispatch(blogReactionsAdded({
            blogId:blog.id,reaction:key
        }))}
         className="bg-white mr-1 ml-1 hover:cursor-pointer hover:bg-gray-100 text-gray-800 font-semibold py-2 px-4 border border-gray-400 rounded">
            {reactionEmoji[key]}
           {blog.reactions[key]}
        </button>
    ))
    )
}