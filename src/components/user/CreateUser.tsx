import Swal  from "sweetalert2";
import {FaPlus} from "react-icons/fa"
import {useDispatch} from "react-redux"

import { useAddUserMutation } from "../../api/apiSlice";
import type {AppDispatch} from "../../features/store"
// import {createUserAPI} from "../../features/reducers/userSlice"
import { toast } from "react-toastify";

export default function CreateUser(){
  const [addUserApi, { isSuccess: addSuccess, error: addError }] = useAddUserMutation();
  function addUserHandler(){
      Swal.fire({
        title: "نام نویسنده را وارد نمایید",
        input: "text",
        inputAttributes: { autocapitalize: "off" },
        showCancelButton: true,
        confirmButtonText: "افزودن",
        cancelButtonText:"لغو",
        showLoaderOnConfirm: true,
        preConfirm: async (username) => {
           if(!username){
            Swal.showValidationMessage("لطفا نام کاربری را وارد نمایید");
           }
           else{
            try {
                await addUserApi(username).unwrap()
                toast.success("نویسنده با موفقیت افزوده شد")
                
                
              } catch (error) {
                console.log(error);
                
                Swal.showValidationMessage(`
                  Request failed: ${error}
                `);
              }
           }
            
            
          
        },
})
      
    }
    

        return(
            <button onClick={addUserHandler} className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-full mr-2 
                inline-flex items-center hover:cursor-pointer
                ">                    <FaPlus/>
                </button>
        )
}