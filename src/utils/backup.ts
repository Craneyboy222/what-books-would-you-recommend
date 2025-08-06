import { exec } from 'child_process';

export function backupDatabase(databaseName: string, backupFileName: string): Promise<void> {
    return new Promise((resolve, reject) => {
        const command = `pg_dump ${databaseName} -f ${backupFileName}`;
        exec(command, (error, stdout, stderr) => {
            if (error) {
                console.error('Error during backup:', stderr);
                return reject(error);
            }
            console.log('Backup completed successfully:', stdout);
            resolve();
        });
    });
}