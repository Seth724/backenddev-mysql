import mysql from 'mysql2';
import { MySQLConfig } from '../defenitions/interfaces/mysql_config';
import dotenv from 'dotenv';
dotenv.config();

export default class DbUtil{
    private static instance :DbUtil;
//     private HOST: string | undefined;
//     private USER:string | undefined;
//     private PASSWORD:string | undefined;
//     private DATABASE:string | undefined;
    private connection:mysql.Connection | undefined;
    private HOST: string;
    private USER: string;
    private PASSWORD: string;
    private DATABASE: string;

    constructor(private connectionConfig: MySQLConfig) {
           this.HOST = connectionConfig.HOST || '';
           this.USER = connectionConfig.USER || '';
           this.PASSWORD = connectionConfig.PASSWORD || '';
           this.DATABASE = connectionConfig.DATABASE || '';

           if (!this.HOST || !this.USER || !this.DATABASE) {
               throw new Error('Database configuration is incomplete.');
           }
       }


//     constructor(private connectionConfig:MySQLConfig){
//         this.HOST = connectionConfig.HOST;
//         this.USER = connectionConfig.USER;
//         this.PASSWORD = connectionConfig.PASSWORD;
//         this.DATABASE = connectionConfig.DATABASE;
//         }

    public static async getInstance(): Promise<DbUtil>{
        if (!DbUtil.instance){
            DbUtil.instance = new DbUtil({
                HOST:process.env.DB_HOST,
                USER:process.env.DB_USER,
                PASSWORD:process.env.DB_PASSWORD,
                DATABASE:process.env.DB_DATABASE
                });
            await DbUtil.instance.createConnection();
            return DbUtil.instance;
            }
            return DbUtil.instance;
           }

//create connection to the dtabase
public createConnection(){
    return new Promise((resolve,reject)=>{
    try{
        this.connection = mysql.createConnection({
            host:this.HOST,
            user:this.USER,
            password:this.PASSWORD,
            database:this.DATABASE});
            //TEST THE CONNECTUION
            this.connection.connect((err:mysql.QueryError | null)=>{
                if(err){
                    reject(err);
                    return;
                    }
                resolve(this.connection);
                });
             }catch(ex){
                console.log('connection failed with the database',ex);
                reject(ex);
                }

                });
              }

//clse connection
    public closeConnection(connection:mysql.Connection){
        connection.end();
        }
}