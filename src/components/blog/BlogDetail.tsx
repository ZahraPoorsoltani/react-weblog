import {useParams,Link,useNavigate} from "react-router-dom"
import {useSelector} from "react-redux"
import Swal from "sweetalert2";
import { useDispatch } from "react-redux";
import {useGetBlogQuery,useDeleteBlogMutation} from "../../api/apiSlice"

import type {RootState,AppDispatch} from "../../features/store"
import ShowTime from "../ShowTime";
import {FaUser,FaEdit,FaTrash} from "react-icons/fa"
import default_im from "../../../public/image-1.jpg"
import ShowAuthor from "../user/ShowAuthor";
import ReactionButtons from "./ReactionButtons";
import { toast } from "react-toastify";

export default function BlogDetail(){
    const { blogId } = useParams<{ blogId: string }>()
    const {data:blog} = useGetBlogQuery(blogId)
    const [deleteBlogApi,{isSuccess:isDeletedBlog}]= useDeleteBlogMutation()
    const navigate = useNavigate()

    const deleteContactConfirm = (blogId: string) => {
        Swal.fire({
          title: "پاک کردن بلاگ",
          text: `مطمئنی که میخوای ای بلاگ رو پاک کنی؟`,
          icon: "warning",
          showCancelButton: true,
          confirmButtonText: "بله، حذف شود",
          cancelButtonText: "انصراف",
        }).then((result) => {
          if (result.isConfirmed) {
            deleteHandler(blogId);
          }
        });
      };
    const deleteHandler =async (blogId:string)=>{
        try{
            await deleteBlogApi(blogId).unwrap()
            toast.error("بلاگ با موفقیت حذف شد")
            navigate("/")

        }
        catch{
            toast.error("مشکلی پیش آمد مجدد امتحان کنید")

        }
              
        
    }
    
    return(
        blog?
        <div className="m-5 mt-20 p-5">
            <section className="flex items-center ">
                <div className="ml-1 rounded-full text-gray-200 bg-gray-500 flex items-center justify-center w-12 h-12">
                    <FaUser />
                </div>
                <span className="ml-1">
                    <ShowAuthor userId={blog.user}></ShowAuthor>
                </span>
                <span className="ml-1" >.</span>
                <span>
                    <ShowTime timeStamp={blog.date}></ShowTime>
                </span>
            </section>
            <section className="mt-5 mb-10">
                <h1 className="text-heading font-semibold text-xl"> {blog.title} </h1>
                <p className="text-sm">اخرین بروزرسانی:
                    <ShowTime timeStamp={blog.date}></ShowTime>  
                </p>
               
            </section>
            <section className="mb-10">
            {blog.content} 
            </section>
            <section >
                <img className="rounded-base w-full object-fill h-150" src={default_im} alt="" />
            </section>
            <hr></hr>

            <section className="flex">
                <div className="flex">
                    <Link to={`/blogs/Edit/${blog.id}`} className="text-xl bg-sky-500 p-4 hover:bg-sky-400 rounded hover:cursor-pointer ">
                        <FaEdit></FaEdit>
                    </Link>
                    <button onClick={()=>deleteContactConfirm(blog.id)} className="text-xl bg-red-500 p-4 hover:bg-red-400 rounded hover:cursor-pointer">
                        <FaTrash></FaTrash>
                    </button>
                </div>
                <div className="flex">
                    <ReactionButtons blog={blog}></ReactionButtons>
                </div>
               
                
            </section>
            
            
        </div>:<div className="m-5 p-5">
            <p>بلاگی با این آیدی پیدا نشد!</p>
        </div>
    )
}