import * as Yup from "yup"


export const blogSchema = Yup.object({
    id:Yup.string(),
    title:Yup.string().
        required(" عنوان الزامی است"),
    content:Yup.string().required("جزییات پست الزامی است"),
    date:Yup.string()
    

})