// import IIntern from "../defenitions/interfaces/intern";
// import { RepoBase } from "../defenitions/repo-base";
// import mysql from "mysql2";
// class InternRepository extends RepoBase<IIntern> {
//     private connection:mysql.Connection | undefined;

//     constructor(){
//         super();
//         this.connection=this.connection;
//     }

//     //save intern record
//     save(record:IIntern):Promise<number>{
//         return new Promise((resolve,reject)=>{
//             try{
//                 const {FirstName,LastName,Address,University}=record;
//                 const sql='INSERT INTO interns (FirstName,LastName,Address,University) VALUES (?,?,?,?)';

//                 const queryParams=[FirstName,LastName,Address,University];

//                 this.connection?.query(sql,queryParams,(err,result)=>{
//                     if(err){
//                         console.error('Error inserting intern record:',err);
//                         reject(err);
//                         return;
//                     }
//                         resolve(result.affectedRows);
                    
//                 });
//             } catch (error) {
//                 reject(error);
//             }

// }

import IIntern from "../defenitions/interfaces/intern.js";
import { RepoBase } from "../defenitions/repo-base.js";
import mysql, { ResultSetHeader, RowDataPacket } from "mysql2";
import connection from "../db/index.js";

class InternRepositoryClass extends RepoBase<IIntern> {
    private connection: mysql.Connection;

    constructor() {
        super();
        this.connection = connection;
    }

    save(record: IIntern): Promise<number> {
        return new Promise((resolve, reject) => {
            try {
                const { FirstName, LastName, Address, University } = record;
                const sql =
                    'INSERT INTO interns (FirstName, LastName, Address, University) VALUES (?, ?, ?, ?)';

                const queryParams = [FirstName, LastName, Address, University];

                this.connection.query<ResultSetHeader>(
                    sql,
                    queryParams,
                    (err, result) => {
                        if (err) {
                            console.error("Error inserting intern record:", err);
                            return reject(err);
                        }

                        resolve(result.affectedRows);
                    }
                );
            } catch (error) {
                reject(error);
            }
        });
    }

    retrieveAll(searchParams?: { id?: number }): Promise<IIntern[]> {
        return new Promise((resolve, reject) => {
            try {
                let sql = 'SELECT * FROM interns';
                const queryParams: any[] = [];

                if (searchParams?.id) {
                    sql += ' WHERE Intern_ID = ?';
                    queryParams.push(searchParams.id);
                }

                this.connection.query<IIntern[]>(sql, queryParams, (err, result) => {
                    if (err) {
                        console.error("Error retrieving intern records:", err);
                        return reject(err);
                    }
                    resolve(result);
                });
            } catch (error) {
                reject(error);
            }
        });
    }

    retrieveById(id: number): Promise<IIntern | null> {
        return new Promise((resolve, reject) => {
            try {
                const sql = 'SELECT * FROM interns WHERE InternID = ?';
                this.connection.query<IIntern[]>(sql, [id], (err, result) => {
                    if (err) {
                        console.error("Error retrieving intern by ID:", err);
                        return reject(err);
                    }
                    resolve(result.length > 0 ? (result[0] as IIntern) : null);

                });
            } catch (error) {
                reject(error);
            }
        });
    }

    update(record: IIntern): Promise<number> {
        return new Promise((resolve, reject) => {
            try {
                const { InternID, FirstName, LastName, Address, University } = record;
                const sql =
                    'UPDATE interns SET FirstName = ?, LastName = ?, Address = ?, University = ? WHERE InternID = ?';

                const queryParams = [FirstName, LastName, Address, University, InternID];
                this.connection.query<ResultSetHeader>(sql, queryParams, (err, result) => {
                    if (err) {
                        console.error("Error updating intern record:", err);
                        return reject(err);
                    }
                    resolve(result.affectedRows);
                });
            } catch (error) {
                reject(error);
            }
        });
    }

    deleteAll(): Promise<number> {
        return new Promise((resolve, reject) => {
            try {
                const sql = 'DELETE FROM interns';
                this.connection.query<ResultSetHeader>(sql, (err, result) => {
                    if (err) {
                        console.error("Error deleting all intern records:", err);
                        return reject(err);
                    }
                    resolve(result.affectedRows);
                });
            } catch (error) {
                reject(error);
            }
        });
    }

    delete(id: number): Promise<number> {
        return new Promise((resolve, reject) => {
            try {
                const sql = 'DELETE FROM interns WHERE InternID = ?';
                this.connection.query<ResultSetHeader>(sql, [id], (err, result) => {
                    if (err) {
                        console.error("Error deleting intern record:", err);
                        return reject(err);
                    }
                    resolve(result.affectedRows);
                });
            } catch (error) {
                reject(error);
            }
        });
    }
}

export const InternRepository = new InternRepositoryClass();