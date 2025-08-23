import express from  'express';
import { logCall, getCallLogs } from '../controllers/callLogsController.js';

const router = express.Router();

router.post('/',logCall);
router.get('/:userId',getCallLogs);


export default router;

