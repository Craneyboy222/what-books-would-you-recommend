import AWS from 'aws-sdk';
import multer from 'multer';
import multerS3 from 'multer-s3';

/**
 * File service for handling file uploads to S3.
 */
class FileService {
  private s3: AWS.S3;

  constructor() {
    this.s3 = new AWS.S3({
      accessKeyId: process.env.AWS_ACCESS_KEY_ID,
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
    });
  }

  /**
   * Function to configure multer for S3 uploads.
   */
  configureMulter() {
    return multer({
      storage: multerS3({
        s3: this.s3,
        bucket: process.env.AWS_S3_BUCKET,
        acl: 'public-read',
        key: function (req, file, cb) {
          cb(null, Date.now().toString() + '-' + file.originalname);
        }
      })
    });
  }
}

export default new FileService();