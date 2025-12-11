// //
// // import { db } from '../configs/db.js';
// // import type { Request, Response } from 'express';
// //
// // export class ItemController {
// //     public static async createItem(req: Request, res: Response) {
// //         const { name } = req.body;
// //         if (!name) {
// //             return res.status(400).json({ error: 'Name is required' });
// //         }
// //         try {
// //             db.data.items.push({ id: db.data.items.length + 1, name });
// //             await db.write();
// //             res.status(201).json({ message: 'Item added successfully', item: { id: db.data.items.length, name } });
// //         } catch (error) {
// //             res.status(500).json({ error: 'Failed to add item' });
// //         }
// //     }
// //
// //     public static async getItems(req: Request, res: Response) {
// //         try {
// //             await db.read();
// //             res.status(200).json({ items: db.data.items });
// //         } catch (error) {
// //             res.status(500).json({ error: 'Failed to retrieve items' });
// //         }
// //     }
// //
// //     public static async updateItem(req: Request, res: Response) {
// //         const idParam = req.params.id;
// //         if (!idParam) {
// //             return res.status(400).json({ error: 'Id is required' });
// //         }
// //
// //         const id = parseInt(idParam);
// //         const { name } = req.body;
// //
// //         if (!name) {
// //             return res.status(400).json({ error: 'Name is required' });
// //         }
// //
// //         try {
// //             const item = db.data.items.find((item: { id: number; name: string }) => item.id === id);
// //             if (!item) {
// //                 return res.status(404).json({ error: 'Item not found' });
// //             }
// //             item.name = name;
// //             await db.write();
// //             res.status(200).json({ message: 'Item updated successfully', item });
// //         } catch (error) {
// //             res.status(500).json({ error: 'Failed to update item' });
// //         }
// //     }
// //
// //     public static async deleteItem(req: Request, res: Response) {
// //         const idParam = req.params.id;
// //         if (!idParam) {
// //             return res.status(400).json({ error: 'Id is required' });
// //         }
// //
// //         const id = parseInt(idParam);
// //
// //         try {
// //             const itemIndex = db.data.items.findIndex((item: { id: number; name: string }) => item.id === id);
// //             if (itemIndex === -1) {
// //                 return res.status(404).json({ error: 'Item not found' });
// //             }
// //             db.data.items.splice(itemIndex, 1);
// //             await db.write();
// //             res.status(200).json({ message: 'Item deleted successfully' });
// //         } catch (error) {
// //             res.status(500).json({ error: 'Failed to delete item' });
// //         }
// //     }
// // }
//
//
// import type { Request, Response } from 'express'; // Use type-only import for Request and Response
// import { v4 as uuidv4 } from 'uuid'; // Import uuidv4
// import ItemSchemaModel from '../models/item-model.js'; // Import ItemSchemaModel
//
// export class ItemController {
//     // Create an item
//     public static async createItem(req: Request, res: Response) {
//         const { name } = req.body;
//         if (!name) {
//             return res.status(400).json({ error: 'Name is required' });
//         }
//         try {
//             const newItem = new ItemSchemaModel({ name, id: uuidv4() });
//             const result = await newItem.save();
//             res.status(201).json({ message: 'Item added successfully', result });
//         } catch {
//             res.status(500).json({ error: 'Failed to add item' });
//         }
//     }
//
//     // Get all items
//     public static async getItems(req: Request, res: Response) {
//         try {
//             const items = await ItemSchemaModel.find();
//             res.status(200).json({ items });
//         } catch {
//             res.status(500).json({ error: 'Failed to retrieve items' });
//         }
//     }
//
//     // Update an item
//     public static async updateItem(req: Request, res: Response) {
//         const id = req.params.id;
//         const { name } = req.body;
//
//         if (!id) {
//             return res.status(400).json({ error: 'Id is required' });
//         }
//         if (!name) {
//             return res.status(400).json({ error: 'Name is required' });
//         }
//
//         try {
//             const updatedItem = await ItemSchemaModel.findByIdAndUpdate(
//                 id,
//                 { name },
//                 { new: true }
//             );
//             if (!updatedItem) {
//                 return res.status(404).json({ error: 'Item not found' });
//             }
//             res.status(200).json({ message: 'Item updated successfully', updatedItem });
//         } catch {
//             res.status(500).json({ error: 'Failed to update item' });
//         }
//     }
//
//     // Delete an item
//     public static async deleteItem(req: Request, res: Response) {
//         const id = req.params.id;
//
//         if (!id) {
//             return res.status(400).json({ error: 'Id is required' });
//         }
//
//         try {
//             const deletedItem = await ItemSchemaModel.findByIdAndDelete(id);
//             if (!deletedItem) {
//                 return res.status(404).json({ error: 'Item not found' });
//             }
//             res.status(200).json({ message: 'Item deleted successfully' });
//         } catch {
//             res.status(500).json({ error: 'Failed to delete item' });
//         }
//     }
// }


import type { Request, Response } from 'express';

import { InternRepository } from '../repositories/intern-repository.js';
import IIntern from '../defenitions/interfaces/intern.js'; 
import { getRepository } from 'typeorm';
import { InternEntity } from '../entities/intern-entity.js';


export class InternController {
    // async create(req: Request, res: Response) {
    //     try {
    //         // Check if req.body exists
    //         if (!req.body) {
    //             return res.status(400).json({error: 'Request body is required'});
    //         }

    //         const {FirstName, LastName, Address, University} = req.body;

    //         // Check each field individually and provide specific error messages
    //         const missingFields = [];
    //         if (!FirstName) missingFields.push('FirstName');
    //         if (!LastName) missingFields.push('LastName'); 
    //         if (!Address) missingFields.push('Address');
    //         if (!University) missingFields.push('University');

    //         if (missingFields.length > 0) {
    //             return res.status(400).json({
    //                 error: `Missing required fields: ${missingFields.join(', ')}`,
    //                 receivedFields: Object.keys(req.body),
    //                 expectedFields: ['FirstName', 'LastName', 'Address', 'University']
    //             });
    //         }    

    //         const newIntern:IIntern = req.body;
    //         const savedIntern = await InternRepository.save(newIntern);
    //         res.status(201).json({message:'Intern added successfully', savedIntern});
    //     } catch(error) {
    //         console.error('Error creating intern:', error);
    //         res.status(500).json({error:'Failed to add intern'});
    //     }      
    // }

        async create(req: Request, res: Response) {
        try {
            // Check if req.body exists
            if (!req.body) {
                return res.status(400).json({error: 'Request body is required'});
            }

            const {FirstName, LastName, Address, University} = req.body;

            // Check each field individually and provide specific error messages
            const missingFields = [];
            if (!FirstName) missingFields.push('FirstName');
            if (!LastName) missingFields.push('LastName'); 
            if (!Address) missingFields.push('Address');
            if (!University) missingFields.push('University');

            if (missingFields.length > 0) {
                return res.status(400).json({
                    error: `Missing required fields: ${missingFields.join(', ')}`,
                    receivedFields: Object.keys(req.body),
                    expectedFields: ['FirstName', 'LastName', 'Address', 'University']
                });
            }    

            const newIntern:IIntern = req.body;
            const internRepository=getRepository(InternEntity);
            const createdIntern=internRepository.create(newIntern);
            const savedIntern = await internRepository.save(createdIntern);
            res.status(201).json({message:'Intern added successfully', savedIntern});
        } catch(error) {
            console.error('Error creating intern:', error);
            res.status(500).json({error:'Failed to add intern'});
        }      
    }
    
    async retrieveAll(req: Request, res: Response) {
        try {
            const interns = await InternRepository.retrieveAll();
            res.status(200).json({ interns });
        } catch(error) {
            console.error('Error retrieving interns:', error);
            res.status(500).json({ error: 'Failed to retrieve interns' });
        }   
    }


    async retrieveById(req: Request, res: Response) {
    try {
        const idParam = req.params.id;

        if (!idParam) {
            return res.status(400).json({ error: "ID parameter is required" });
        }

        const id = parseInt(idParam);
        const intern = await InternRepository.retrieveById(id);

        if (!intern) {
            return res.status(404).json({ error: "Intern not found" });
        }

        res.status(200).json({ intern });
    } catch (error) {
        console.error("Error retrieving intern by ID:", error);
        res.status(500).json({ error: "Failed to retrieve intern" });
    }
}


    async update(req: Request, res: Response) {
    try {
        const idParam = req.params.id;

        if (!idParam) {
            return res.status(400).json({ error: "ID parameter is required" });
        }

        const id = parseInt(idParam);

        const updatedData: IIntern = req.body;
        updatedData.Intern_ID = id;

        const affectedRows = await InternRepository.update(updatedData);

        if (affectedRows === 0) {
            return res.status(404).json({ error: "Intern not found" });
        }

        res.status(200).json({ message: "Intern updated successfully" });
    } catch (error) {
        console.error("Error updating intern:", error);
        res.status(500).json({ error: "Failed to update intern" });
    }
}

    
    async delete(req: Request, res: Response) {
    try {
        const idParam = req.params.id;

        if (!idParam) {
            return res.status(400).json({ error: "ID parameter is required" });
        }

        const id = parseInt(idParam);

        const affectedRows = await InternRepository.delete(id);

        if (affectedRows === 0) {
            return res.status(404).json({ error: "Intern not found" });
        }

        res.status(200).json({ message: "Intern deleted successfully" });
    } catch (error) {
        console.error("Error deleting intern:", error);
        res.status(500).json({ error: "Failed to delete intern" });
    }
}

    async deleteAll(req: Request, res: Response) {
        try {
            const affectedRows = await InternRepository.deleteAll();
            res.status(200).json({ message: 'All interns deleted successfully', affectedRows });
        } catch(error) {
            console.error('Error deleting all interns:', error);
            res.status(500).json({ error: 'Failed to delete interns' });
        }
    }

}