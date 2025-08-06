import { writeFileSync, appendFileSync } from 'fs';
import { AuditEvent } from '../types/security';

const auditLogFile = 'audit.log';

export const logAuditEvent = (event: AuditEvent) => {
  const logEntry = `${new Date().toISOString()} | ${event.userId} | ${event.action} | ${event.details}\n`;
  appendFileSync(auditLogFile, logEntry);
};