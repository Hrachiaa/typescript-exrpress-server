import QuestionRepo from '../repositories/QuestionRepo';
import UserRepo from '../repositories/UserRepo';
import ApiError from '../middlewares/ApiError';

type QuestionRow = {
    id: number;
    text: string;
    is_correct: boolean;
    user_id: number;
};

type QuestionDel = {
    id: number;
    status: string;
};

class QuestionService {
    static async create(userId: number, text: string): Promise<QuestionRow> {
        const user = await UserRepo.findById(userId);
        if (!user) {
            throw ApiError.notFound(`User ${userId} not found`);
        }
        return QuestionRepo.insert(userId, text);
    }
    static async list(userId: number): Promise<QuestionRow[]> {
        const user = await UserRepo.findById(userId);
        if (!user) {
            throw ApiError.notFound(`User ${userId} not found`);
        }
        const items = await QuestionRepo.findAll(userId);
        if (items.length === 0) {
            throw ApiError.notFound(`No questions for user ${userId}`);
        }
        return items;
    }
    static async updateIsCorrect(
        userId: number,
        qId: number,
        isCorrect: boolean
    ): Promise<QuestionRow> {
        const owned = await QuestionRepo.findOneOwned(userId, qId);
        if (!owned) {
            throw ApiError.notFound(
                `Question ${qId} not found or not owned by user ${userId}`
            );
        }
        const updated = await QuestionRepo.updateIsCorrect(isCorrect, qId);
        return updated;
    }
    static async deleteById(userId: number, qId: number): Promise<QuestionDel> {
        const owned = await QuestionRepo.findOneOwned(userId, qId);
        if (!owned) {
            throw ApiError.notFound(
                `Question ${qId} not found or not owned by user ${userId}`
            );
        }
        await QuestionRepo.deleteQuestion(userId, qId);
        return {
            id: qId,
            status: `Question was deleted`,
        };
    }
    static async randomById(userId: number): Promise<QuestionRow> {
        const items = await QuestionRepo.findAll(userId);
        if (items.length === 0) {
            throw ApiError.notFound(
                `User ${userId} has no question or doesn't exist`
            );
        }
        const random = await QuestionRepo.randomQuestion(userId);
        return random;
    }
}

export default QuestionService;
