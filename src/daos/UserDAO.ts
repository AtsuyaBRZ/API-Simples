import type { IUser } from '../models/User.js';
import { User } from '../models/User.js';
import type { CreateUserDTO } from '../dtos/UserDTO.js';

export interface IUserDAO {
  findAll(): Promise<IUser[]>;
  findById(id: number): Promise<IUser | undefined>;
  create(userData: CreateUserDTO): Promise<IUser>;
}

export class MemoryUserDAO implements IUserDAO {
  private users: IUser[] = [];
  private currentId: number = 1;

  async findAll(): Promise<IUser[]> {
    return this.users;
  }

  async findById(id: number): Promise<IUser | undefined> {
    return this.users.find(user => user.id === id);
  }

  async create(userData: CreateUserDTO): Promise<IUser> {
    const newUser = new User(
      this.currentId++,
      userData.nome,
      userData.email,
      userData.senha
    );
    this.users.push(newUser);
    return newUser;
  }
}