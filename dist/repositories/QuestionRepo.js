"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const pool_1 = __importDefault(require("../db/pool"));
class QuestionRepo {
    static async insert(userId, text) {
        const { rows } = await pool_1.default.query('INSERT INTO questions (user_id, text) values ($1, $2) RETURNING *', [userId, text]);
        return rows[0];
    }
    static async findAll(userId) {
        const { rows } = await pool_1.default.query('SELECT * FROM questions WHERE user_id = $1', [userId]);
        return rows;
    }
    static async findOneOwned(userId, qId) {
        const { rows } = await pool_1.default.query('SELECT * FROM questions WHERE id = $1 AND user_id = $2', [qId, userId]);
        return rows[0] ?? null;
    }
    static async updateIsCorrect(isCorrect, qId) {
        const { rows } = await pool_1.default.query('UPDATE questions set is_correct = $1 where id = $2 RETURNING *', [isCorrect, qId]);
        return rows[0];
    }
    static async deleteQuestion(userId, qId) {
        await pool_1.default.query('DELETE FROM questions where id = $1 AND user_id = $2', [
            qId,
            userId,
        ]);
    }
    static async randomQuestion(userId) {
        const { rows } = await pool_1.default.query('SELECT * FROM questions where user_id = $1 ORDER BY RANDOM() LIMIT 1', [userId]);
        return rows[0];
    }
}
exports.default = QuestionRepo;
