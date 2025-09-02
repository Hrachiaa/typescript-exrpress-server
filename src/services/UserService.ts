import UserRepo from '../repositories/UserRepo';
import ApiError from '../middlewares/ApiError';

type UserRow = { id: number; created_at: string };
type UserDel = { id: number; status: string };

class UserService {
    static async create(): Promise<UserRow> {
        return UserRepo.insert();
    }
    static async list(): Promise<UserRow[]> {
        return UserRepo.findAll();
    }
    static async get(id: number): Promise<UserRow> {
        const user = await UserRepo.findById(id);
        if (!user) {
            throw ApiError.notFound(`User ${id} not found`);
        }
        return user;
    }
    static async remove(id: number): Promise<UserDel> {
        const isUser = await UserService.get(id);
        if (!isUser) {
            throw ApiError.notFound(`User ${id} not found`);
        }
        await UserRepo.cascadeDelete(id);
        return { id, status: 'User deleted' };
    }
}

export default UserService;
