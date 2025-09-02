"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const pg_1 = require("pg");
const { DATABASE_URL, DB_SSL } = process.env;
if (!DATABASE_URL) {
    throw new Error('DATABASE_URL не задан в .env');
}
const pool = new pg_1.Pool({
    connectionString: DATABASE_URL,
    ssl: DB_SSL === 'true' ? { rejectUnauthorized: false } : false,
});
exports.default = pool;
