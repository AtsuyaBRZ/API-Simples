import type { IUser } from "../models/User.js";

export interface CreateUserDTO {
    nome: string;
    email: string;
    senha: string;
}

export class UserResponseDTO {
    id: number;
    nome: string;
    email: string

    constructor(user: IUser) {
        this.id = user.id
        this.nome = user.nome
        this.email = user.email
    }

    static fromList(users: IUser[]): UserResponseDTO[] {
        return users.map(user => new UserResponseDTO(user));
    }
}