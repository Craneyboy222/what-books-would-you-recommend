import AWS from 'aws-sdk';
import winston from 'winston';

const s3 = new AWS.S3();

export const uploadFile = async (bucketName: string, key: string, body: Buffer | string): Promise<string> => {
  try {
    const params = { Bucket: bucketName, Key: key, Body: body };
    const data = await s3.upload(params).promise();
    winston.info(`File uploaded successfully to ${data.Location}`);
    return data.Location;
  } catch (error) {
    winston.error('Error uploading file:', error);
    throw new Error('File upload failed');
  }
};

export const deleteFile = async (bucketName: string, key: string): Promise<void> => {
  try {
    const params = { Bucket: bucketName, Key: key };
    await s3.deleteObject(params).promise();
    winston.info(`File deleted successfully from ${bucketName}/${key}`);
  } catch (error) {
    winston.error('Error deleting file:', error);
    throw new Error('File deletion failed');
  }
};