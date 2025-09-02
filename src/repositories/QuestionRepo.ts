import { QueryResult } from 'pg';
import db from '../db/pool';

class QuestionRepo {
    static async insert(userId: number, text: string) {
        const { rows }: QueryResult = await db.query(
            'INSERT INTO questions (user_id, text) values ($1, $2) RETURNING *',
            [userId, text]
        );
        return rows[0];
    }
    static async findAll(userId: number) {
        const { rows }: QueryResult = await db.query(
            'SELECT * FROM questions WHERE user_id = $1',
            [userId]
        );
        return rows;
    }
    static async findOneOwned(userId: number, qId: number) {
        const { rows }: QueryResult = await db.query(
            'SELECT * FROM questions WHERE id = $1 AND user_id = $2',
            [qId, userId]
        );
        return rows[0] ?? null;
    }
    static async updateIsCorrect(isCorrect: boolean, qId: number) {
        const { rows }: QueryResult = await db.query(
            'UPDATE questions set is_correct = $1 where id = $2 RETURNING *',
            [isCorrect, qId]
        );
        return rows[0];
    }
    static async deleteQuestion(userId: number, qId: number): Promise<void> {
        await db.query('DELETE FROM questions where id = $1 AND user_id = $2', [
            qId,
            userId,
        ]);
    }
    static async randomQuestion(userId: number) {
        const { rows }: QueryResult = await db.query(
            'SELECT * FROM questions where user_id = $1 ORDER BY RANDOM() LIMIT 1',
            [userId]
        );
        return rows[0];
    }
}

export default QuestionRepo;
