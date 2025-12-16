import { Router } from 'express';
import { CategoriaChatbotController } from '../controllers/categoria-chatbot.controller';

const router = Router();

router.get('/', CategoriaChatbotController.getAll);
router.get('/:id', CategoriaChatbotController.getById);
router.post('/', CategoriaChatbotController.create);
router.put('/:id', CategoriaChatbotController.update);
router.delete('/:id', CategoriaChatbotController.delete);

export { router as categoriaChatbotRouter };
