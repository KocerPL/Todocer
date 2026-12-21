export interface UserSessionModel
{
    id:number,
    userId:number,
    tokenHash:string,
    createdAt:Date,
    expiresAt:Date,
    revokedAt:Date|null
}