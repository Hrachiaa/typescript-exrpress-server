"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const pool_1 = __importDefault(require("../db/pool"));
class UserRepo {
    static async insert() {
        const { rows } = await pool_1.default.query('INSERT INTO users DEFAULT VALUES RETURNING *');
        return rows[0];
    }
    static async findAll() {
        const { rows } = await pool_1.default.query('SELECT * FROM users');
        return rows;
    }
    static async findById(id) {
        const { rows } = await pool_1.default.query('SELECT * FROM users where id = $1', [id]);
        return rows[0] ?? null;
    }
    static async cascadeDelete(id) {
        await pool_1.default.query('DELETE FROM questions where user_id = $1', [id]);
        await pool_1.default.query('DELETE FROM users where id = $1', [id]);
    }
}
exports.default = UserRepo;
