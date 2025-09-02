import { Request, Response, NextFunction } from 'express';
import QuestionService from '../services/QuestionService';
import ApiError from '../middlewares/ApiError';

type IdParams = { id: string };
type IdQParams = { id: string; qId: string };
type CreateQuestionBody = { text: string };
type UpdateQuery = { is: 'true' | 'false' };

class QuestionController {
    async createQuestion(
        req: Request<IdParams, any, CreateQuestionBody>,
        res: Response,
        next: NextFunction
    ) {
        if (!req.body.text) {
            throw ApiError.badRequest('Text is required');
        }
        try {
            const id = Number(req.params.id);
            res.json(await QuestionService.create(id, req.body.text));
        } catch (error) {
            next(error);
        }
    }
    async getQuestionsByUser(
        req: Request<IdParams>,
        res: Response,
        next: NextFunction
    ) {
        try {
            const id = Number(req.params.id);
            res.json(await QuestionService.list(id));
        } catch (error) {
            next(error);
        }
    }
    async updateQuestion(
        req: Request<IdQParams, any, any, UpdateQuery>,
        res: Response,
        next: NextFunction
    ) {
        try {
            const id = Number(req.params.id);
            const qId = Number(req.params.qId);
            res.json(
                await QuestionService.updateIsCorrect(
                    id,
                    qId,
                    req.query.is === 'true'
                )
            );
        } catch (error) {
            next(error);
        }
    }
    async deleteQuestion(
        req: Request<IdQParams>,
        res: Response,
        next: NextFunction
    ) {
        try {
            const id = Number(req.params.id);
            const qId = Number(req.params.qId);
            res.json(await QuestionService.deleteById(id, qId));
        } catch (error) {
            next(error);
        }
    }
    async randomQuestion(
        req: Request<IdParams>,
        res: Response,
        next: NextFunction
    ) {
        try {
            const id = Number(req.params.id);
            res.json(await QuestionService.randomById(id));
        } catch (error) {
            next(error);
        }
    }
}

export default new QuestionController();
