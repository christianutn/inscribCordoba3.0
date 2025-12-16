import { Router } from 'express';
import { TutorController } from '../controllers/tutor.controller';
import { validationMiddleware } from '../middlewares/ValidationMiddleware';
import { CreateTutorDto } from '../../../application/dtos/tutor/CreateTutorDto';

const router = Router();

router.post(
    '/',
    validationMiddleware(CreateTutorDto),
    TutorController.create
);

router.get('/', TutorController.getAll);

export default router;
