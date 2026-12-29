export interface UserSessionDto
{
    createdAt:Date;
    expiresAt:Date;
}
export function fromSnakeCaseCurrentSessionDto(scUserSessionDto:any):UserSessionDto
{
    return {
        createdAt:scUserSessionDto.created_at,
        expiresAt:scUserSessionDto.expires_at
    }
}