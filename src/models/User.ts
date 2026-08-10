export interface IUser {
    id: number
    nome: string;
    email: string;
    senha: string;
}

export class User implements IUser {
    constructor(
        public id: number,
        public nome: string,
        public email: string,
        public senha: string
    ){}
}