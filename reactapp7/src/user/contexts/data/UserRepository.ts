import { UserDataSource } from './sources/UserDataSource';
import { User } from '../../entity/User';


export class UserRepository {

    static USER_RECORDS = 'USER'

    constructor(
        private readonly userDatasource: UserDataSource
    ) {}

    public static live(
        networkDatasource: () => UserDataSource = () =>
          new UserDataSource()
      ): UserDataSource {
        return new UserRepository(
          networkDatasource()
        );
      }

    async create (user: User): Promise<void> {
      return await this.userDatasource.create(user)
    }

    async update (user: User): Promise<void> {
      return await this.userDatasource.update(user)
    }

    async delete() {
      return await this.userDatasource.delete();
    }

    async get(): Promise<User | null> {
      return await this.userDatasource.get();
    }

}