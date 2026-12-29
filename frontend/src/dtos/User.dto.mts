export interface UserDto
{
    id:number,
    username:string,
    createdAt:Date,
    updatedAt:Date|undefined
}

export function fromSnakeCaseUserDto(scUserDto:any):UserDto
{
    return {
        id:scUserDto.id,
        username:scUserDto.username,
        createdAt:scUserDto.created_at,
        updatedAt:scUserDto.updated_at
    };
}