import {RowDataPacket} from "mysql2"



export default interface IIntern extends RowDataPacket {
    InternID?:number,
    FirstName?:string,
    LastName?:string,
    Address?:string,
    University?:string
    }