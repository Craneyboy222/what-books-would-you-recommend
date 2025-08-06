import { Queue, QueueScheduler, Worker } from 'bullmq';
import winston from 'winston';

const connection = { host: 'localhost', port: 6379 };

export const createQueue = (name: string): Queue => {
  try {
    const queue = new Queue(name, { connection });
    new QueueScheduler(name, { connection });
    winston.info(`Queue created: ${name}`);
    return queue;
  } catch (error) {
    winston.error('Error creating queue:', error);
    throw new Error('Queue creation failed');
  }
};

export const addJobToQueue = async (queue: Queue, jobName: string, data: any): Promise<void> => {
  try {
    await queue.add(jobName, data);
    winston.info(`Job added to queue: ${jobName}`);
  } catch (error) {
    winston.error('Error adding job to queue:', error);
    throw new Error('Job addition failed');
  }
};

export const processQueue = (queue: Queue, jobName: string, processor: (job: any) => Promise<void>): void => {
  try {
    const worker = new Worker(queue.name, processor, { connection });
    winston.info(`Processing started for queue: ${queue.name}`);

    worker.on('completed', (job) => winston.info(`Job completed: ${job.id}`));
    worker.on('failed', (job, err) => winston.error(`Job failed: ${job.id}, error: ${err}`));
  } catch (error) {
    winston.error('Error processing queue:', error);
    throw new Error('Queue processing failed');
  }
};