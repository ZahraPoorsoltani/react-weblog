import {Link} from "react-router-dom"
import default_im from "../../../public/image-1.jpg"
import type {IBlog} from "../../types/IBlog"

 export default function Blog({blogItem}:{blogItem:IBlog}){
    return(


    <div className="bg-white block max-w-sm p-6 border border-gray-300 rounded shadow-xs">
        <a href="#">
            <img className="rounded-base" src={default_im} alt="" />
        </a>
        <a href="#">
            <h5 className="mt-6 mb-2 text-2xl font-semibold tracking-tight text-heading">{blogItem.title}</h5>
        </a>
        <p className="mb-6 text-body">
            {blogItem.content.substring(0,100)}
        </p>
        <Link to={`/blogs/${blogItem.id}`} className="inline-flex items-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">
            خواندن بیشتر
            <svg className="w-4 h-4 ms-1.5 rtl:rotate-180 -me-0.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 12H5m14 0-4 4m4-4-4-4"/></svg>
        </Link>
    </div>


    )
}