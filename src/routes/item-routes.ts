
// import express from 'express';
// //import { ItemController } from '../controllers/item-controller.js';


// const router=express.Router();

// // router.post('/add-item', ItemController.createItem);
// //
// // router.get('/get-items', ItemController.getItems);
// // router.put('/update-item/:id', ItemController.updateItem);
// // router.delete('/delete-item/:id', ItemController.deleteItem);

// router.post('/add-item', ()=>{});
// router.get('/get-items', ()=>{});

// export default router

import express from 'express';
import { InternController } from '../controllers/intern-controller.js';

const router = express.Router();
const internController=new InternController();


router.post('/add-intern',  internController.create.bind(internController));

router.get('/get-interns', internController.retrieveAll.bind(internController));

router.get('/get-intern/:id', internController.retrieveById.bind(internController));

router.put('/update-intern/:id', internController.update.bind(internController));   
router.delete('/delete-intern/:id', internController.delete.bind(internController));
router.delete('/delete-interns', internController.deleteAll.bind(internController));

export default router;