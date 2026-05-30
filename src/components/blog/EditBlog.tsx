import {Link,useNavigate,useParams} from "react-router-dom"
import {Formik,Form,Field,ErrorMessage} from "formik"
import {useDispatch,useSelector} from "react-redux"
import { toast } from "react-toastify"
import {useEffect} from "react"

import {selectAllUsers} from "../../features/reducers/userSlice"
import {useGetBlogQuery,useEditBlogMutation} from "../../api/apiSlice"
import type { RootState ,AppDispatch} from "../../features/store"
import { blogSchema } from "../../validation/BlogValidation"
import type { IBlog,IUser } from "../../types/IBlog"
import default_im from "../../../public/image-1.jpg"

export default function EditBlog(){

    const navigate = useNavigate()
    const allUsers:IUser[] = useSelector(selectAllUsers)


    const { blogId } = useParams<{ blogId: string }>()
    
    const {data:editBlog} = useGetBlogQuery(blogId)
    const [editBlogApi,{isSuccess:edittedSuccess}] = useEditBlogMutation()
    console.log("edittedSuccess==>",edittedSuccess);
    
    
    
    function editBlogSubmit(values:IBlog,actions){
        values.date = new Date().toISOString()
        editBlogApi(values).unwrap()
        
        if(edittedSuccess){
            actions.resetForm()
            toast.success("بلاگ با موفقیت ویرایش شد")
            navigate(`/blogs/${values.id}`)
        }
        else{
            toast.error("مشکلی پیش آمد دوباره امتحان کنید")
        }
        

        
    }
    return(
        <div className="flex justify-center m-5 mt-20 p-5 ">
            
        <Formik initialValues={{title:editBlog?.title,
                                content:editBlog?.content,
                                date:editBlog?.date,
                                id:editBlog?.id,
                                user:editBlog?.user,
                                reactions:editBlog?.reactions,

        }} 
        enableReinitialize
            validationSchema={blogSchema}
            onSubmit={(values:IBlog,actions)=>{
                editBlogSubmit(values,actions)}} >
                {({ errors, touched }) => (
                <Form className="w-full max-w-lg p-5 bg-slate-300">
                    <h1 className="text-center text-2xl font-semibold">
                        ویرایش بلاگ</h1>
                    <div className=" -mx-3 mb-6">
                        <div className="w-full  p-3  mb-6 md:mb-0">
                            <label className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2">
                                عنوان
                            </label>
                            <Field  className={`appearance-none block w-full  text-gray-700 border border-gray-500 rounded py-3 px-4 leading-tight 
                             focus:outline-purple-600 focus:bg-white 
                             ${errors.title && touched.title ? "border-red-500 focus:border-red-500": "border-gray-400 focus:border-purple-600"}`}
                            type="text" 
                            name="title"
                            placeholder="عنوان را وارد نمایید"
                            />
                            <ErrorMessage name="title" render=
                                    {msg=><span className="text-red-500">{msg}</span> } />
                        </div>
                        <div className="w-full  p-3 ">
                            <label className="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2" >
                                محتوا
                            </label>
                            <Field 
                            as="textarea"
                            className={`appearance-none block w-full  text-gray-700 border border-gray-400 rounded py-3 px-4 leading-tight focus:outline-purple-600 focus:bg-white focus:border-gray-500
                            ${errors.content && touched.content ? "border-red-500 focus:border-red-500": "border-gray-400 focus:border-purple-600"}`}
                            name="content"
                            placeholder="محتوا را وارد نمایید" />
                            <ErrorMessage name="content" render=
                                    {msg=><span className="text-red-500">{msg}</span> }/>
                        </div>
                        <div className="w-full  p-3 relative">
                            <Field  className={`block appearance-none w-full border border-gray-400 text-gray-700 py-3 px-4 pr-8 rounded leading-tight focus:outline-purple-600 focus:bg-white focus:border-gray-500
                            ${errors.user && touched.user ? "border-red-500 focus:border-red-500": "border-gray-400 focus:border-purple-600"}`}
                            name="user" as="select">
                                <option defaultValue={""}>انتخاب کنید</option>
                                {allUsers.length>0 && allUsers.map((item)=>(
                                    <option key={item.id} value={item.id}>{item.fullname}</option>
                                ))}
                                
                            </Field>
                            <ErrorMessage name="user" render=
                                    {msg=><span className="text-red-500">{msg}</span> }/>
                            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center px-2 text-gray-700">
                                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                            </div>
                        </div>
                      
                    </div>
                    
                    <div className="w-full  mt-3 mb-6 md:mb-0 flex">
                        <button type="submit" className="w-1/2 bg-purple-600 hover:bg-purple-500 cursor-pointer ml-1 rounded text-white font-bold py-2 px-4">ذخیره</button>
                        <Link to= "/" className="w-1/2 bg-red-600 hover:bg-red-500 cursor-pointer rounded ml-1 text-white font-bold py-2 px-4 inline-flex items-center justify-center">انصراف</Link>
                    </div>
                </Form>)}
            </Formik>
            <img src={default_im} className="w-1/2  hidden md:block"/>

        </div>

    )
}