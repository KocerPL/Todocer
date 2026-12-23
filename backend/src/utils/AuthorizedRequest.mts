import type { UserDto } from "../dto/User.dto.mjs";
import type { UserSessionSafeDto } from "../dto/UserSessionSafe.dto.mjs";

export type AuthorizedRequest = Request & {
  user?: UserDto;
  session?:UserSessionSafeDto;
};