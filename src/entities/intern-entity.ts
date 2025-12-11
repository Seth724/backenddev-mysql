import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class InternEntity {
    // Define entity properties and columns here
    @PrimaryGeneratedColumn()

    INternID!: number | undefined;
   @Column({type:"varchar", length:255})
    FirstName!: string| undefined;
    @Column({type:"varchar", length:255})
    LastName!: string| undefined;
    @Column({type:"varchar", length:255})
    Address!: string| undefined;
    @Column({type:"varchar", length:255})
    University!: string| undefined;
}