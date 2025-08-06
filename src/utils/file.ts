import fs from 'fs';
import path from 'path';

export const saveFile = (file, directory) => {
  const filePath = path.join(directory, file.originalname);
  fs.writeFileSync(filePath, file.buffer);
  return filePath;
};

export const deleteFile = (filePath) => {
  fs.unlinkSync(filePath);
};
