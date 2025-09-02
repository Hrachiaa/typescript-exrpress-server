"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const UserService_1 = __importDefault(require("../services/UserService"));
class UserController {
    async createUser(req, res, next) {
        try {
            res.json(await UserService_1.default.create());
        }
        catch (error) {
            next(error);
        }
    }
    async getUsers(req, res, next) {
        try {
            res.json(await UserService_1.default.list());
        }
        catch (error) {
            next(error);
        }
    }
    async getOneUser(req, res, next) {
        try {
            const id = Number(req.params.id);
            res.json(await UserService_1.default.get(id));
        }
        catch (error) {
            next(error);
        }
    }
    async deleteUser(req, res, next) {
        try {
            const id = Number(req.params.id);
            res.json(await UserService_1.default.remove(id));
        }
        catch (error) {
            next(error);
        }
    }
}
exports.default = new UserController();
