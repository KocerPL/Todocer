export interface UserModel
{
    id:number,
    username:string,
    created_at:Date,
    updated_at:Date|undefined,
    issuer:string,
    subject:string
}