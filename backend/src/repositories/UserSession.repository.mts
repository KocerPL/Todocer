import type { Pool, ResultSetHeader, RowDataPacket } from "mysql2/promise";
import type { UserSessionModel } from "../models/UserSession.model.mjs";
import type { CreateUserSessionModel } from "../models/CreateUserSession.model.mjs";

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
        const [rows] = await this.db.execute<RowDataPacket[]>("SELECT FROM users_sessions id WHERE tokenHash=? AND expires_at<= NOW() AND revoked_at IS NULL",[
            tokenHash
        ]);
        if(rows.length<1)
            return false;
        return true
    }
    async getOpenSessionWithTokenHash(tokenHash:string):Promise<UserSessionModel>
    {
        const [rows] = await this.db.execute<RowDataPacket[]>("SELECT FROM users_sessions id,user_id,created_at,expires_at WHERE tokenHash=? AND expires_at<= NOW() AND revoked_at IS NULL",[
            tokenHash
        ]);
        if(rows.length<1)
            throw new Error("There is no open user session with tokenHash!");
        return {
            id:rows[0]!.id,
            userId:rows[0]!.user_id,
            tokenHash,
            createdAt:rows[0]!.created_at,
            expiresAt:rows[0]!.expires_at,
            revokedAt:null
        };
    }
}