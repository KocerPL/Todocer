export interface LoginTransactionModel
{
    id:number;
    stateHash:string;
    nonce: string;
    codeVerifier:string;
    redirectUri:string|null;
    createdAt:string;
    expiresAt:string;
    completedAt:string|null;
}