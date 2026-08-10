import type { Request, Response } from 'express';
import { UserService } from '../services/UserService.js';
import type { CreateUserDTO } from '../dtos/UserDTO.js';

export class UserController {
  constructor(private userService: UserService) {}

  async getUsers(req: Request, res: Response): Promise<Response> {
    try {
      const users = await this.userService.getAllUsers();
      return res.status(200).json(users);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Erro interno';
      return res.status(500).json({ error: message });
    }
  }

  async createUser(req: Request, res: Response): Promise<Response> {
    try {
      const body: CreateUserDTO = req.body;
      const newUser = await this.userService.createUser(body);
      return res.status(201).json(newUser);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Erro na requisição';
      return res.status(400).json({ error: message });
    }
  }
}