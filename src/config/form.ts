/* Form configuration */
export const FORM_CONFIG = {
  validation: {
    username: {
      minLength: 3,
      maxLength: 20,
      regex: /^[a-zA-Z0-9_]+$/, // Allow alphanumeric and underscores
    },
    password: {
      minLength: 8,
      regex: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/, // Minimum eight characters, at least one letter and one number
    },
    email: {
      regex: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
    },
  },
  submissionTimeout: 5000, // Timeout for form submissions in milliseconds
};