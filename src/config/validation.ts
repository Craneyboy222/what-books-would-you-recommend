import { body, param } from 'express-validator';

export const userValidationRules = [
  body('username').isString().isLength({ min: 3 }),
  body('email').isEmail(),
  body('password').isStrongPassword()
];

export const questionValidationRules = [
  body('content').isString().isLength({ min: 10 })
];

export const answerValidationRules = [
  body('content').isString().isLength({ min: 10 }),
  param('question_id').isInt()
];