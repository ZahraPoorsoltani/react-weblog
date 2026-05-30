import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import {createBrowserRouter,RouterProvider} from "react-router-dom"
import MainLayout from './layouts/MainLayout.tsx'
import NotFound404 from './components/NotFound404.tsx'
import UsersList from "./components/user/UsersList.tsx"
import ErrorFound from './components/ErrorFound.tsx'
import { Provider,useDispatch } from 'react-redux'
import {store} from "./features/store"
import BlogDetail from './components/blog/BlogDetail.tsx'
import CreateBlog from './components/blog/CreateBlog.tsx'
import EditBlog from './components/blog/EditBlog.tsx'

const router = createBrowserRouter([{
  path:"/",
  element:<MainLayout/>,
  errorElement:<ErrorFound/>,
  children :[{
    path:"/",
    element:<App/>,
  },{
    path:"/blogs/:blogId",
    element:<BlogDetail></BlogDetail>
  },
  {
    path:"/blogs/create",
    element:<CreateBlog></CreateBlog>
  },
  {
    path:"/blogs/Edit/:blogId",
    element:<EditBlog></EditBlog>
  },
{
  path:"/users",
  element:<UsersList/>
}]

}])


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router}></RouterProvider>
    </Provider>
  </StrictMode>,
  )
