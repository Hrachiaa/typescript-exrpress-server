"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const QuestionController_1 = __importDefault(require("../controller/QuestionController"));
const router = express_1.default.Router();
router.post('/users/:id/questions/', QuestionController_1.default.createQuestion);
router.get('/users/:id/questions/', QuestionController_1.default.getQuestionsByUser);
router.delete('/users/:id/questions/:qId', QuestionController_1.default.deleteQuestion);
router.patch('/users/:id/questions/:qId', QuestionController_1.default.updateQuestion);
router.get('/users/:id/questions/random', QuestionController_1.default.randomQuestion);
exports.default = router;
