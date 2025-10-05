// frontend/src/components/InputPanel.jsx
import React from 'react';
import FileUploader from './FileUploader';

const InputPanel = ({ 
  imageFile, 
  setImageFile, 
  textInput, 
  setTextInput, 
  handleAnalyze, 
  isLoading 
}) => {
  const isAnalysisDisabled = isLoading || (!imageFile && !textInput.trim());

  return (
    <div className="input-panel">
      <h2>Analyse Your Content</h2>
      
      <p className="input-subtitle">Upload a meme image below for review</p>
      <FileUploader 
        imageFile={imageFile} 
        setImageFile={setImageFile} 
      />
      
      <p className="input-subtitle"> Paste text below for analysis:</p>
      <textarea
        placeholder="Enter Hinglish text here..."
        value={textInput}
        onChange={(e) => setTextInput(e.target.value)}
        rows="6"
        className="hinglish-text-area"
      />
      
      <button 
        onClick={handleAnalyze} 
        disabled={isAnalysisDisabled}
        className="analyze-button"
      >
        {isLoading ? 'Processing...' : 'Analyze Content'}
      </button>
      
      {isAnalysisDisabled && !isLoading && (
       <p className="input-feedback-message">
      Please provide either an image or text to begin analysis.
       </p>
      )}
      
    </div>
  );
};

export default InputPanel;