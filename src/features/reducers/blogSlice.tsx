import { createSlice,createSelector} from "@reduxjs/toolkit";
import {createEntityAdapter, type PayloadAction} from "@reduxjs/toolkit"


import type { IBlog } from "../../types/IBlog";
import {getAllBlogs,addBlog,deleteBlog,updateBlog} from "../../services/blogService"
import type {RootState} from "../store"
import { apiSlice } from "../../api/apiSlice"


// export const fetchBlogs= createAsyncThunk("/blogs/fetchBlogs",async()=>{
//   const response = await getAllBlogs()
//   return response.data
// })

// export const createBlog = createAsyncThunk("/blogs/createBlog",async (initialBlog:IBlog)=>
//   {
//   const response  = await addBlog(initialBlog) 
//   return response.data

// }
// )
// export const delBlog=createAsyncThunk("/blogs/deleteBlog",async (blogId:string)=>{
//   const response = await deleteBlog(blogId)
//   return blogId

// })
// export const editBlogApi = createAsyncThunk("/blogs/editBlogs",async ({initialState,blogId}:{ initialState: IBlog; blogId: string }
// )=>{
//   const response = await updateBlog(initialState,blogId)
//   return response.data
// })

const blogAdaptor= createEntityAdapter({
  sortComparer:(a,b:IBlog)=>b.date.localeCompare(a.date)
})

const initialState = blogAdaptor.getInitialState({
  status:"idle",
  error:null,
 
})
const blogResult = apiSlice.endpoints.getBlogs.select(undefined)

const selectBlogData = createSelector(
    blogResult,
    (blogResult) => blogResult.data ?? initialState 
);



const blogSlice = createSlice({
  name: "blogs",
  initialState: initialState,
  reducers: {   
    
    blogReactionsAdded:(state,action)=>{
      const {blogId,reaction} =action.payload 
      const selectedBlog= state.entities[blogId]
    
      if(selectedBlog){
        selectedBlog.reactions[reaction]+=1
        blogAdaptor.updateOne(state, {
          id: blogId,         
          changes: selectedBlog,       
        })
      }
      
    }
    
  },
  // extraReducers:(builder)=>{
  //   builder.addCase(fetchBlogs.fulfilled,(state,action)=>{
  //       state.status="completed"
  //       blogAdaptor.upsertMany(state,action.payload)
        
  //   })
  //   .addCase(fetchBlogs.pending,(state,action)=>{
  //     state.status="loading"
  //   })
  //   .addCase(fetchBlogs.rejected,(state,action)=>{
  //     state.error=action.error.message
  //     state.status="failed"
  //   })
  //   .addCase(createBlog.fulfilled,(state,action)=>{
  //     state.status="completed"
  //     blogAdaptor.addOne(state,action.payload)
      
  //   })
  //   .addCase(delBlog.fulfilled,(state,action)=>{
  //     const blogId = action.payload   
  //     state.status="completed"
  //     blogAdaptor.removeOne(state,blogId)
  //   })
  //   .addCase(editBlogApi.fulfilled,(state,action)=>{
  //     const blog:IBlog = action.payload
  //     state.status="completed"
  //     blogAdaptor.updateOne(state, {
  //       id: blog.id,         
  //       changes: blog,       
  //     })
      
    // })
// }
});

export const {selectAll:selectAllBlog,
  selectById:selectBlogById,
  selectIds:selectBlogIds} =
    blogAdaptor.getSelectors((state:RootState)=>selectBlogData(state))
      
export const { blogReactionsAdded } = blogSlice.actions;
export default blogSlice.reducer;
