export interface ILogin {
    username: string,
    password_hash: string
}

export interface IGetMe {
    username: string,
    password_hash: string
    role: string
}

export interface IResgister {
    email: string,
    user_name: string,
    tel: string,
    password: string
}
