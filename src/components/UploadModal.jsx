import { useState } from 'react';

const UploadModal = () => {
  const [files, setFiles] = useState([]);

  const handleFiles = (event) => {
    const selected = Array.from(event.target.files);
    const newFiles = selected.map(file => ({ name: file.name, status: 'Uploading' }));
    setFiles([...files, ...newFiles]);

    selected.forEach((file, index) => {
      setTimeout(() => {
        setFiles(prev => prev.map((f, i) => i === files.length + index ? { ...f, status: 'Success' } : f));
      }, 1000 + Math.random() * 2000);
    });
  };

  return (
    <div className="p-4 bg-white border rounded shadow-md space-y-4">
      <input type="file" multiple onChange={handleFiles} />
      <div>
        {files.map((file, index) => (
          <div key={index} className="flex justify-between p-2 border-b">
            <span>{file.name}</span>
            <span>{file.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UploadModal;
