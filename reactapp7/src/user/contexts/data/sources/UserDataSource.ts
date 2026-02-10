import { User } from "../../../entity/User";


export class UserDataSource {
  async delete(): Promise<void> {
    try {
      localStorage.clear();
    } catch (error) {
      console.error(error);
    }
  }

  async update(u: User): Promise<void> {
    try {
      localStorage.setItem('user', JSON.stringify(u));
    } catch (error) {
      console.error(error);
    }
  }

  async create(u: User): Promise<void> {
    try {
      localStorage.setItem('user', JSON.stringify(u));
    } catch (error) {
      console.error(error);
    }
  }

  async get(): Promise<User | null> {
    try {
      const localUser = localStorage.getItem('user');
      return localUser ? JSON.parse(localUser) : null;
    } catch (error) {
        console.error(error);
      return null;
    }
  }
}