import { Md5 } from 'ts-md5';

export type User = {
	uid: number,
	username: string,
	banned: boolean,
}

export type UserSave = {
	uid: number,
	username: string,
	passwordhash: string,
}


export function savePassHash(user: User, pass: string): UserSave {
	var a: UserSave = {
		uid: user.uid,
		username: user.username,
		passwordhash: Md5.hashStr(pass)
	}
	return a
}
