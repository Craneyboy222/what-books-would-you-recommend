import Queue from 'bull';

/**
 * Queue service to handle job processing with Bull.
 */
class QueueService {
  private jobQueue: Queue.Queue;

  constructor() {
    this.jobQueue = new Queue('jobQueue');

    this.jobQueue.process(async (job) => {
      // Job processing logic here
      console.log('Processing job:', job.data);
    });
  }

  /**
   * Function to add a job to the queue.
   * @param jobData Data for the job
   */
  async addJob(jobData: any) {
    try {
      await this.jobQueue.add(jobData);
    } catch (error) {
      console.error('Error adding job to queue:', error);
    }
  }
}

export default new QueueService();