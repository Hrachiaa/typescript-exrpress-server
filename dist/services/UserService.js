"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const UserRepo_1 = __importDefault(require("../repositories/UserRepo"));
const ApiError_1 = __importDefault(require("../middlewares/ApiError"));
class UserService {
    static async create() {
        return UserRepo_1.default.insert();
    }
    static async list() {
        return UserRepo_1.default.findAll();
    }
    static async get(id) {
        const user = await UserRepo_1.default.findById(id);
        if (!user) {
            throw ApiError_1.default.notFound(`User ${id} not found`);
        }
        return user;
    }
    static async remove(id) {
        const isUser = await UserService.get(id);
        if (!isUser) {
            throw ApiError_1.default.notFound(`User ${id} not found`);
        }
        await UserRepo_1.default.cascadeDelete(id);
        return { id, status: 'User deleted' };
    }
}
exports.default = UserService;
