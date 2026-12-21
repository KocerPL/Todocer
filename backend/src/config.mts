export interface Config
{
    oauth:{
        clientId:string,
        authorizationEndpoint:string,
        redirectUri:string
    },
    database:{
        host:string,
        port:number,
        user:string,
        password:string,
        database:string
    }
}