import type { Pool, ResultSetHeader, RowDataPacket } from "mysql2/promise";
import type {CreateLoginTransactionModel } from "../models/CreateLoginTransactionModel.mjs";
import type { LoginTransactionModel } from "../models/LoginTransactionModel.mjs";

export class OAuthRepository
{
    constructor(private readonly db:Pool)
    {}
    async createLoginTransaction(loginTransaction:CreateLoginTransactionModel):Promise<number>
    {
        const [result] =  await this.db.execute<ResultSetHeader>("INSERT INTO oauth_login_transactions (state_hash,nonce,code_verifier,redirect_uri,created_at,expires_at,completed_at) VALUES (?,?,?,?,?,?,?)",
            [loginTransaction.stateHash,loginTransaction.nonce,loginTransaction.codeVerifier,loginTransaction.redirectUri,loginTransaction.createdAt,loginTransaction.expiresAt,loginTransaction.completedAt]
        );
        return result.insertId;
    }
    async getOpenLoginTransaction(stateHash:string):Promise<LoginTransactionModel>
    {
        const [rows] = await this.db.execute<RowDataPacket[]>(
            "SELECT id,nonce,code_verifier,redirect_uri,created_at,expires_at FROM oauth_login_transactions WHERE state_hash=? AND expires_at>= NOW() AND completed_at IS NULL",
            [stateHash]
        );
        if(rows.length<1)
            throw new Error("There is no row with this state hash!");
        return {
            id:rows[0]!.id,
            stateHash,
            nonce:rows[0]!.nonce,
            codeVerifier:rows[0]!.code_verifier,
            redirectUri:rows[0]!.redirect_uri,
            createdAt:rows[0]!.created_at,
            expiresAt:rows[0]!.expires_at,
            completedAt:null
        };
    }
    async hasOpenLoginTransaction(stateHash:string):Promise<boolean>
    {
        const [rows] = await this.db.execute<RowDataPacket[]>(
            "SELECT id FROM oauth_login_transactions WHERE state_hash=? AND expires_at>= NOW() AND completed_at IS NULL",
            [stateHash]
        );
        return rows.length>0;
    }
    async completeTransaction(id:number):Promise<void>
    {
         const [result] =  await this.db.execute<ResultSetHeader>("UPDATE oauth_login_transactions SET completed_at=NOW() WHERE id=? AND completed_at IS NULL AND expires_at > NOW()",[id]);
         if(result.affectedRows<1)
            throw new Error("There is no open transaction with this id!");
    }

}