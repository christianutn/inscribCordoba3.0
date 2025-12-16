import { Router } from 'express';
import { container } from 'tsyringe';
import { DepartamentoController } from '../controllers/departamento.controller';

const departamentoRoutes = Router();
const controller = container.resolve(DepartamentoController);

departamentoRoutes.get('/', (req, res) => controller.getAll(req, res));
departamentoRoutes.get('/:id', (req, res) => controller.getById(req, res));
departamentoRoutes.post('/', (req, res) => controller.create(req, res));
departamentoRoutes.put('/:id', (req, res) => controller.update(req, res));
departamentoRoutes.delete('/:id', (req, res) => controller.delete(req, res));

export { departamentoRoutes };
