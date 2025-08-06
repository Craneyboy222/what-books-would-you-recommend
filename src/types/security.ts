export type AuditEvent = {
  userId: number;
  action: string;
  details?: string;
};