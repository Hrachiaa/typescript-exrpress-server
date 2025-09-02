"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const QuestionService_1 = __importDefault(require("../services/QuestionService"));
const ApiError_1 = __importDefault(require("../middlewares/ApiError"));
class QuestionController {
    async createQuestion(req, res, next) {
        if (!req.body.text) {
            throw ApiError_1.default.badRequest('Text is required');
        }
        try {
            const id = Number(req.params.id);
            res.json(await QuestionService_1.default.create(id, req.body.text));
        }
        catch (error) {
            next(error);
        }
    }
    async getQuestionsByUser(req, res, next) {
        try {
            const id = Number(req.params.id);
            res.json(await QuestionService_1.default.list(id));
        }
        catch (error) {
            next(error);
        }
    }
    async updateQuestion(req, res, next) {
        try {
            const id = Number(req.params.id);
            const qId = Number(req.params.qId);
            res.json(await QuestionService_1.default.updateIsCorrect(id, qId, req.query.is === 'true'));
        }
        catch (error) {
            next(error);
        }
    }
    async deleteQuestion(req, res, next) {
        try {
            const id = Number(req.params.id);
            const qId = Number(req.params.qId);
            res.json(await QuestionService_1.default.deleteById(id, qId));
        }
        catch (error) {
            next(error);
        }
    }
    async randomQuestion(req, res, next) {
        try {
            const id = Number(req.params.id);
            res.json(await QuestionService_1.default.randomById(id));
        }
        catch (error) {
            next(error);
        }
    }
}
exports.default = new QuestionController();
