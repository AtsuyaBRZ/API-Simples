import type { IUserDAO } from '../daos/UserDAO.js';
import type { CreateUserDTO } from '../dtos/UserDTO.js';
import { UserResponseDTO } from '../dtos/UserDTO.js';
import { ValidatorUtil } from '../utils/ValidatorUtil.js';

export class UserService {
  constructor(private userDao: IUserDAO) {}

  async getAllUsers(): Promise<UserResponseDTO[]> {
    const users = await this.userDao.findAll();
    return UserResponseDTO.fromList(users);
  }

  async createUser(data: CreateUserDTO): Promise<UserResponseDTO> {
    if (!ValidatorUtil.isValidEmail(data.email)) {
      throw new Error('E-mail em formato inválido.');
    }

    if (!data.nome || !data.senha) {
      throw new Error('Nome e senha são obrigatórios.');
    }

    const createdUser = await this.userDao.create(data);
    return new UserResponseDTO(createdUser);
  }
}