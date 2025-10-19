import express from 'express'

import { validationReq } from '../middlewares/handleValidation'
import userSchema from '../validators/joi/userSchema';

const router = express.Router();

router.post('/register', validationReq(userSchema), (req, res) => {
    return res.status(200).json({
        message : 'user register seccss',
        data : req.body
    })
})

export default router; 