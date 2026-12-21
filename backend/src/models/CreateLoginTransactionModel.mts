export interface CreateLoginTransactionModel
{
    stateHash:string;
    nonce: string;
    codeVerifier:string;
    redirectUri:string|null;
    createdAt:Date;
    expiresAt:Date;
    completedAt:Date|null;
}