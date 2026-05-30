export interface IBlog{
    id:string,
    date:string,
    title:string,
    content:string,
    user:string,
    reactions:{
        like:number,
        heart:number,
        rocket:number,
        eyes:number
    }
       
}
    


export interface IUser{
    id:string,
    fullname:string
}