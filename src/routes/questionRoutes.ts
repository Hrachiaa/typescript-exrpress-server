import express from 'express';
import QuestionController from '../controller/QuestionController';
const router = express.Router();

router.post('/users/:id/questions/', QuestionController.createQuestion);
router.get('/users/:id/questions/', QuestionController.getQuestionsByUser);
router.delete('/users/:id/questions/:qId', QuestionController.deleteQuestion);
router.patch('/users/:id/questions/:qId', QuestionController.updateQuestion);
router.get('/users/:id/questions/random', QuestionController.randomQuestion);

export default router;
