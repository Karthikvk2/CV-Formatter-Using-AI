import express from 'express';
import { saveRegistration, getRegistration } from '../../controllers/registration.controller.js';

const router = express.Router();


router.get('/registration/:cvId', getRegistration);


router.post('/registration', saveRegistration);

export default router;