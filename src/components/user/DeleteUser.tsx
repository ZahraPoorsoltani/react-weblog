import {FaTrash} from "react-icons/fa"
import Swal from "sweetalert2"
import {useDispatch} from "react-redux"
import type {AppDispatch} from "../../features/store"
import {useDeleteUserMutation} from "../../api/apiSlice"

import type {IUser} from "../../types/IBlog"
// import {deleteUserAPI} from "../../features/reducers/userSlice"
import { toast } from "react-toastify"
import { use } from "react"
export default function DeleteUSer({user}:{user:IUser}){

    const [deleteUser, { isLoading: isDeleting, isSuccess: deleteSuccess, error: deleteError }] = useDeleteUserMutation();

    const deleteContactConfirm = () => {
        Swal.fire({
          title: "پاک کردن نویسنده",
          text: `مطمئنی که میخوای ${user.fullname} رو پاک کنی؟`,
          icon: "warning",
          showCancelButton: true,
          confirmButtonText: "بله، حذف شود",
          cancelButtonText: "انصراف",
        }).then((result) => {
          if (result.isConfirmed) {
            deleteHandler(user.id);
          }
        });
      };

    const deleteHandler=async(userId)=>{
        await deleteUser(userId).unwrap();
        console.log("isDeleting",isDeleting);
        console.log("deleteSuccess",deleteSuccess);
        console.log("deleteError",deleteError);
        
        
        toast.error("نویسنده با موفقیت حذف شد.")
    }
    return (
            <button onClick={deleteContactConfirm} className="text-red-300 hover:text-red-700 text-white font-bold py-2 px-4 rounded-full
                inline-flex items-center hover:cursor-pointer
                ">                    <FaTrash className="text-red-500"/>
                </button>
        )
}