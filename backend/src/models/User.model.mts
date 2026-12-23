import type { UserDto } from "../dto/User.dto.mjs";

export interface UserModel
{
    id:number,
    username:string,
    createdAt:Date,
    updatedAt:Date|undefined,
    issuer:string,
    subject:string
}
export function userModelToUserDto(model:UserModel):UserDto
{
    return {
        id:model.id,
        username:model.username,
        createdAt:model.createdAt,
        updatedAt:model.updatedAt
    }
}