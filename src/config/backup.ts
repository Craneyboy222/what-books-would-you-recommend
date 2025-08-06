/* Backup configuration */
export const BACKUP_CONFIG = {
  frequency: 'daily', // Options: 'hourly', 'daily', 'weekly'
  retentionPeriod: 30, // Retain backups for 30 days
  storageLocation: 's3://enterprise-app-backups', // Amazon S3 bucket URL
  encryption: true, // Enable encryption for backups
  maxRetries: 3, // Retry attempts for backup failures
};