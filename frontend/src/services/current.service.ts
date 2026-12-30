import { getApiUrl } from "../config/config";
import { fromSnakeCaseUserDto, type UserDto } from "../dtos/User.dto.mts";
import { fromSnakeCaseCurrentSessionDto, type UserSessionDto } from "../dtos/UserSession.dto.mts";

let cachedUser:UserDto|undefined=undefined;
export async function getCurrentUser():Promise<UserDto>
{
    if(cachedUser!=undefined)
        return cachedUser;
    const response = await fetch(getApiUrl()+"/current/user",{
        credentials: "include",
    });
    if(!response.ok)
    {
        console.error(response);
        throw new Error(`Fetch failed with status ${response.status}`,{cause:{statusCode:response.status}});
    }
    let rJson = await response.json();
    cachedUser = fromSnakeCaseUserDto(rJson);
    return cachedUser;
}

export async function getCurrentSession():Promise<UserSessionDto>
{
    const response = await fetch(getApiUrl()+"/current/user");
    if(!response.ok)
    {
        console.error(response);
        throw new Error(`Fetch failed with status ${response.status}`,{cause:{statusCode:response.status}});
    }
    let rJson = await response.json();
    return fromSnakeCaseCurrentSessionDto(rJson);
}