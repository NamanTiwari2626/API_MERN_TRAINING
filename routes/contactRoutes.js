import express from 'express';
import { save,getContacts ,getContactByID, updateContactById, deleteContactById } from './../controller/contactController.js';
import { isAuthenticate } from './../middleware/Auth.js';
const router = express.Router();

router.post('/save', isAuthenticate,save);
router.get('/getAllContacts', getContacts);
router.get('/:id', getContactByID);
router.put('/:id', updateContactById);
router.delete('/:id', deleteContactById);

export const contactRoutes = router;