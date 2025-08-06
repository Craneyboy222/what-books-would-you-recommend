import React, { useState } from 'react';
import PropTypes from 'prop-types';

interface FileUploadProps {
  onFileUpload: (file: File) => void;
  className?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileUpload, className }) => {
  const [fileName, setFileName] = useState('');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setFileName(event.target.files[0].name);
      onFileUpload(event.target.files[0]);
    }
  };

  return (
    <div className={`file-upload ${className}`} aria-label="File upload">
      <input type="file" onChange={handleChange} />
      <span>{fileName}</span>
    </div>
  );
};

FileUpload.propTypes = {
  onFileUpload: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default FileUpload;