export const generateTestUser = (usernameSuffix: string) => {
  return {
    username: `testuser_${usernameSuffix}`,
    password: 'P@ssw0rd',
    email: `testuser_${usernameSuffix}@example.com`,
  };
};