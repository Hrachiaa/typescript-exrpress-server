"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const QuestionRepo_1 = __importDefault(require("../repositories/QuestionRepo"));
const UserRepo_1 = __importDefault(require("../repositories/UserRepo"));
const ApiError_1 = __importDefault(require("../middlewares/ApiError"));
class QuestionService {
    static async create(userId, text) {
        const user = await UserRepo_1.default.findById(userId);
        if (!user) {
            throw ApiError_1.default.notFound(`User ${userId} not found`);
        }
        return QuestionRepo_1.default.insert(userId, text);
    }
    static async list(userId) {
        const user = await UserRepo_1.default.findById(userId);
        if (!user) {
            throw ApiError_1.default.notFound(`User ${userId} not found`);
        }
        const items = await QuestionRepo_1.default.findAll(userId);
        if (items.length === 0) {
            throw ApiError_1.default.notFound(`No questions for user ${userId}`);
        }
        return items;
    }
    static async updateIsCorrect(userId, qId, isCorrect) {
        const owned = await QuestionRepo_1.default.findOneOwned(userId, qId);
        if (!owned) {
            throw ApiError_1.default.notFound(`Question ${qId} not found or not owned by user ${userId}`);
        }
        const updated = await QuestionRepo_1.default.updateIsCorrect(isCorrect, qId);
        return updated;
    }
    static async deleteById(userId, qId) {
        const owned = await QuestionRepo_1.default.findOneOwned(userId, qId);
        if (!owned) {
            throw ApiError_1.default.notFound(`Question ${qId} not found or not owned by user ${userId}`);
        }
        await QuestionRepo_1.default.deleteQuestion(userId, qId);
        return {
            id: qId,
            status: `Question was deleted`,
        };
    }
    static async randomById(userId) {
        const items = await QuestionRepo_1.default.findAll(userId);
        if (items.length === 0) {
            throw ApiError_1.default.notFound(`User ${userId} has no question or doesn't exist`);
        }
        const random = await QuestionRepo_1.default.randomQuestion(userId);
        return random;
    }
}
exports.default = QuestionService;
