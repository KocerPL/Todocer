import type { Pool, ResultSetHeader, RowDataPacket } from "mysql2/promise";
import type { UserModel } from "../models/User.model.mjs";
import type { CreateUserModel } from "../models/CreateUser.model.mjs";


export class UserRepository
{
    constructor(private readonly db:Pool)
    {}
    async findByExternalIdentity(
        issuer:string,
        subject:string
    ):Promise<UserModel> {
        const [rows] = await this.db.execute<RowDataPacket[]>(
            `SELECT id,username,created_at,updated_at FROM users WHERE issuer=? AND subject=?`,[issuer,subject]
        );
        if(rows.length<1)
                throw new Error("There is no user with issuer and subject!");
        return {
            id: rows[0]!.id,
            issuer,
            subject,
            username: rows[0]!.username,
            created_at: rows[0]!.created_at,
            updated_at: rows[0]!.updated_at
        }
    }
    async hasUserWithExternalIdentity(
        issuer:string,
        subject:string
    ):Promise<boolean> {
        const [rows] = await this.db.execute<RowDataPacket[]>(
            `SELECT id FROM users WHERE issuer=? AND subject=?`,[issuer,subject]
        );
        if(rows.length<1)
               return false;
        return true
    }
    async createUser(createdUser:CreateUserModel):Promise<number>
    {
          const [result] =  await this.db.execute<ResultSetHeader>("INSERT INTO users (username,issuer,subject,created_at,updated_at) VALUES (?,?,?,NOW(),NULL)",
            [createdUser.username,createdUser.issuer,createdUser.subject]
        );
        return result.insertId;
    }
}