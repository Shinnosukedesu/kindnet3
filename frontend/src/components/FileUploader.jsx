// frontend/src/components/FileUploader.jsx
import React, { useState } from 'react';


const FileUploader = ({ imageFile, setImageFile }) => {
    const [dragActive, setDragActive] = useState(false);
    const inputRef = React.useRef(null);

    const handleDrop = (e) => {
        e.preventDefault();
        setDragActive(false);
        const files = e.dataTransfer.files;
        if (files && files[0]) {
            setImageFile(files[0]);
        }
    };

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setImageFile(e.target.files[0]);
        }
    };

    const handleRemove = (e) => {
        // Prevent triggering the file input click when clicking remove button
        e.stopPropagation(); 
        setImageFile(null);
        if (inputRef.current) {
            inputRef.current.value = ''; // Reset file input value
        }
    };

    return (
        <div className="file-uploader"
            onDragEnter={handleDrag} 
            onDragLeave={handleDrag} 
            onDragOver={handleDrag} 
            onDrop={handleDrop}
            onClick={() => inputRef.current.click()}
        >
            <input 
                type="file" 
                ref={inputRef} 
                id="file-upload-input" 
                accept="image/jpeg, image/png, image/jpg"
                onChange={handleChange} 
                style={{ display: 'none' }} 
            />
            
            {imageFile ? (
                <>
                    <p>✅ *File Selected:* {imageFile.name}</p>
                    <button onClick={handleRemove} style={{ marginTop: '10px' }}>Remove Image</button>
                </>
            ) : (
                <>
                   <div className="file-uploader-placeholder">
        <p>Drag and drop file here</p>
        <small>Limit 200MB per file: JPG, JPEG, PNG</small>
         </div>
    <button style={{ marginTop: '10px' }}>Browse files</button>
                </>
            )}
        </div>
    );
};

export default FileUploader;