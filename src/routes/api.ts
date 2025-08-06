import express from 'express';
import { body, param } from 'express-validator';
import { validateRequest } from '../middleware/validateRequest';
import { getQuestions, postQuestion, getQuestion, postAnswer, voteAnswer, getRecommendations, postComment, getUserProfile } from '../controllers/apiController';

const router = express.Router();

// Retrieve a list of questions
router.get('/questions', getQuestions);

// Submit a new question
router.post('/questions', body('content').isString().notEmpty(), validateRequest, postQuestion);

// Retrieve a specific question and its answers
router.get('/questions/:id', param('id').isInt(), validateRequest, getQuestion);

// Submit a new answer
router.post('/answers', body('question_id').isInt(), body('content').isString().notEmpty(), validateRequest, postAnswer);

// Vote on an answer
router.post('/answers/:id/vote', param('id').isInt(), validateRequest, voteAnswer);

// Retrieve book recommendations for a user
router.get('/recommendations', getRecommendations);

// Submit a new comment on an answer
router.post('/comments', body('answer_id').isInt(), body('content').isString().notEmpty(), validateRequest, postComment);

// Retrieve user profile information
router.get('/users/:id', param('id').isInt(), validateRequest, getUserProfile);

export default router;