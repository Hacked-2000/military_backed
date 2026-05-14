import { Router } from 'express';
import { authenticate, authorize } from './middleware/auth.js';
import * as authController from './controllers/authController.js';
import * as dashboardController from './controllers/dashboardController.js';
import * as purchaseController from './controllers/purchaseController.js';
import * as transferController from './controllers/transferController.js';
import * as assignmentController from './controllers/assignmentController.js';
import * as baseController from './controllers/baseController.js';

const router = Router();

router.post('/auth/login', authController.login);
router.post('/auth/register', authController.register);

router.get('/dashboard/metrics', authenticate, dashboardController.getDashboardMetrics);

router.post('/purchases', authenticate, authorize('admin', 'base_commander', 'logistics_officer'), purchaseController.createPurchase);
router.get('/purchases', authenticate, purchaseController.getPurchases);

router.post('/transfers', authenticate, authorize('admin', 'base_commander', 'logistics_officer'), transferController.createTransfer);
router.get('/transfers', authenticate, transferController.getTransfers);

router.post('/assignments', authenticate, authorize('admin', 'base_commander'), assignmentController.createAssignment);
router.get('/assignments', authenticate, assignmentController.getAssignments);

router.post('/expenditures', authenticate, authorize('admin', 'base_commander'), assignmentController.createExpenditure);
router.get('/expenditures', authenticate, assignmentController.getExpenditures);

router.get('/bases', authenticate, baseController.getBases);
router.get('/equipment-types', authenticate, baseController.getEquipmentTypes);

export default router;
