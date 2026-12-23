import mysql, { type Pool } from "mysql2/promise"
import type { Config } from "../config.mjs"

export class Database {
    private db:Pool;
    constructor(private readonly config:Config)
    {
         this.db = mysql.createPool(
        {
            host: process.env.DB_HOST ?? config.database.host ?? "localhost",
            port: Number(process.env.DB_PORT ?? config.database.port?? 3306),
            user: process.env.DB_USER ?? config.database.user,
            password: process.env.DB_PASSWORD?? config.database.password,
            database: process.env.DB_NAME??config.database.database,

            namedPlaceholders: true,
            waitForConnections:true,
            connectionLimit:10,
            queueLimit:0,
            timezone:"Z"
        });
    }
    get():Pool
    {
        return this.db;
    }

}
