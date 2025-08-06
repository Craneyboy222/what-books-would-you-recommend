import * as yup from 'yup';

const userSchema = yup.object().shape({
  username: yup.string().required().min(3),
  password: yup.string().required().min(8),
  email: yup.string().email().required()
});

const questionSchema = yup.object().shape({
  content: yup.string().required()
});

const answerSchema = yup.object().shape({
  content: yup.string().required()
});

export { userSchema, questionSchema, answerSchema };
