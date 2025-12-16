import { Router } from 'express';
import { UsuarioController } from '../controllers/usuario.controller';
import { validationMiddleware } from '../middlewares/ValidationMiddleware';
import { CreateUsuarioDto } from '../../../application/dtos/usuario/CreateUsuarioDto';

const router = Router();

router.post(
    '/registrar',
    validationMiddleware(CreateUsuarioDto),
    UsuarioController.create
);

router.get('/', UsuarioController.getAll);

export { router as usuarioRoutes };
