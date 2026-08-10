import { Router } from 'express';
import { MemoryUserDAO } from '../daos/UserDAO.js';
import { UserService } from '../services/UserService.js';
import { UserController } from '../controllers/UserController.js';

const router = Router();

// Instanciamento e Injeção de Dependências
const userDao = new MemoryUserDAO();
const userService = new UserService(userDao);
const userController = new UserController(userService);

router.get('/', (req, res) => userController.getUsers(req, res));
router.post('/', (req, res) => userController.createUser(req, res));

export default router;