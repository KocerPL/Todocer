import type { Pool, ResultSetHeader, RowDataPacket } from "mysql2/promise";
import type { UserSessionModel } from "../models/UserSession.model.mjs";
import type { CreateUserSessionModel } from "../models/CreateUserSession.model.mjs";
import type { UserModel } from "../models/User.model.mjs";

export class UserSessionRepository
{
    constructor(private readonly db:Pool)
        {}
    async createSession(createSessionModel:CreateUserSessionModel)
    {
        const [result] =  await this.db.execute<ResultSetHeader>("INSERT INTO users_sessions (user_id,token_hash,expires_at,created_at,revoked_at) VALUES (?,?,?,NOW(),NULL)",
            [createSessionModel.userId,createSessionModel.tokenHash,createSessionModel.expiresAt]
        );
        return result.insertId;
    }
    async hasOpenSessionWithTokenHash(tokenHash:string):Promise<boolean>
    {
        const [rows] = await this.db.execute<RowDataPacket[]>("SELECT FROM users_sessions id WHERE tokenHash=? AND expires_at> NOW() AND revoked_at IS NULL",[
            tokenHash
        ]);
        if(rows.length<1)
            return false;
        return true
    }
    async getOpenSessionWithTokenHash(tokenHash:string):Promise<UserSessionModel>
    {
        const session= await this.tryGetOpenSessionWithTokenHash(tokenHash);
        if(session ==undefined)
            throw new Error("Session doesn't exist!");
        return session;
    }
    async tryGetOpenSessionWithTokenHash(tokenHash:string):Promise<UserSessionModel|undefined>
    {
        const [rows] = await this.db.execute<RowDataPacket[]>("SELECT  id,user_id,created_at,expires_at FROM users_sessions WHERE tokenHash=? AND expires_at> NOW() AND revoked_at IS NULL",[
            tokenHash
        ]);
        if(rows.length<1)
            return undefined;
        return {
            id:rows[0]!.id,
            userId:rows[0]!.user_id,
            tokenHash,
            createdAt:rows[0]!.created_at,
            expiresAt:rows[0]!.expires_at,
            revokedAt:null
        };
    }
    async tryGetOpenSessionUserWithTokenHash(tokenHash:string):Promise<UserModel|undefined>
    {
        const [rows] = await this.db.execute<RowDataPacket[]>("SELECT u.id,u.username,u.created_at,u.updated_at,u.issuer,u.subject FROM users_sessions us INNER JOIN users u ON u.id = us.user_id WHERE us.token_hash=? AND us.expires_at> NOW() AND us.revoked_at IS NULL",[
            tokenHash
        ]);
        if(rows.length<1)
            return undefined;
        return {
            id:rows[0]!.id,
            username:rows[0]!.username,
            createdAt:rows[0]!.created_at,
            updatedAt:rows[0]!.updated_at,
            issuer:rows[0]!.issuer,
            subject:rows[0]!.subject
        };
    }
    async tryGetOpenSessionAndUserWithTokenHash(tokenHash:string):Promise<{user:UserModel,session:UserSessionModel}|undefined>
    {
        const [rows] = await this.db.execute<RowDataPacket[]>("SELECT u.id as uid,u.username,u.created_at as uca,u.updated_at,u.issuer,u.subject,us.id as usid,us.created_at as usca,us.expires_at FROM users_sessions us INNER JOIN users u ON u.id = us.user_id WHERE us.token_hash=? AND us.expires_at> NOW() AND us.revoked_at IS NULL",[
            tokenHash
        ]);
        if(rows.length<1)
            return undefined;
        return {
            user:{
                id:rows[0]!.uid,
                username:rows[0]!.username,
                createdAt:rows[0]!.uca,
                updatedAt:rows[0]!.updated_at,
                issuer:rows[0]!.issuer,
                subject:rows[0]!.subject
            },
            session: {
                id:rows[0]!.sid,
                userId:rows[0]!.uid,
                createdAt:rows[0]!.usca,
                expiresAt:rows[0]!.expires_at,
                revokedAt:null,
                tokenHash
            }
        };
    }
}