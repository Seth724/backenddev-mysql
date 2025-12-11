// // import {Low}from 'lowdb';
// // import {JSONFile}from 'lowdb/node';
// //
// // interface DbSchema{
// // items:{id:number;name:string}[];
// // }
// // const adapter=new JSONFile<DbSchema>('db.json');
// // const db=new Low<DbSchema>(adapter,{
// // items:[]
// // });
// //
// // async function initializeDb(){
// // await db.read();
// // db.data=db.data||{items:[]};
// // await db.write();
// // }
// //
// // export{db,initializeDb};
//
// import mongoose, { Schema, Document } from 'mongoose';
//
// // Define the interface for the Item document
// export interface IItem extends Document {
//   name: string;
//   id: string;
// }
//
// // Define the schema for the Item model
// const ItemSchema: Schema = new Schema({
//   name: { type: String, required: true },
//   id: { type: String, required: true, unique: true },
// });
//
// // Create the model
// const ItemSchemaModel = mongoose.model<IItem>('Item', ItemSchema);
//
// export default ItemSchemaModel;


// const mysql=require("mysql2");
//
// const connection=mysql.createConnection({
//     host:'localhost',
//     user:'root',
//     password:"",
//     database:'metaroon_db'
//     });
//
// //connect to database
// connection.connect((err:any)=>{
//     if(err){
//         console.error('Error connecting to database:',err);
//         return;
//     }
//     console.log('Connected to MySQL database');
// });
//
// //create db
// app.get('/createdb',(req:any,res:any)=>{
//     let sql='CREATE DATABASE metaroon_db';
//     connection.query(sql,(err:any,result:any)=>{
//         if(err) throw err;
//         console.log(result);
//         res.send('Database created...');
//     });
// }

import dotenv from "dotenv"
dotenv.config();

export default abstract class DbConfig {
    public static DB_HOST: string = process.env.DB_HOST || 'localhost';
    public static DB_USER: string = process.env.DB_USER as string;
    public static DB_PASSWORD: string = process.env.DB_PASSWORD as string;
    public static DB_DATABASE: string = process.env.DB_DATABASE as string;
}   