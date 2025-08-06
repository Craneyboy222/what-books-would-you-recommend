/* Event configuration */
export const EVENT_CONFIG = {
  notification: {
    newAnswer: 'NEW_ANSWER_NOTIFICATION',
    newComment: 'NEW_COMMENT_NOTIFICATION',
  },
  analytics: {
    pageView: 'PAGE_VIEW_EVENT',
    userInteraction: 'USER_INTERACTION_EVENT',
  },
  logging: {
    level: 'info', // Log levels: 'debug', 'info', 'warn', 'error'
    file: '/var/log/enterprise-app.log', // Log file location
    maxFileSize: '10m', // Maximum file size before rotation
    maxFiles: '14d', // Retain logs for 14 days
  },
};