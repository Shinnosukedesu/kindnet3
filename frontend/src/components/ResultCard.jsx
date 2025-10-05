// Project/frontend/src/components/ResultCard.jsx

import React from 'react';

const ACTION_CONFIG = {
  POPUP: { icon: '💡', text: 'Less Offensive', className: 'result-card-popup' },
  FLAG: { icon: '🚩', text: 'Harmful', className: 'result-card-flag' },
  BLOCK: { icon: '🛑', text: 'Extremely Offensive', className: 'result-card-block' },
  default: { icon: '❓', text: 'Unknown', className: '' },
};

const ResultCard = ({ prediction }) => {
  const { 
    prediction: label, 
    suggested_action: action, 
    severity_score: score 
  } = prediction;
  
  const { icon, text: actionText, className: actionClass } = ACTION_CONFIG[action] || ACTION_CONFIG.default;

  return (
    <div className={`result-card ${actionClass}`}>
      <h3>Analysis Complete!</h3>
      <p>
        <strong>Predicted Label:</strong> 
        <span style={{fontWeight: 'bold', textTransform: 'capitalize'}}>{label}</span>
      </p>
      <p>
        <strong>Severity Score:</strong> 
        {score !== undefined ? score.toFixed(4) : 'N/A'}
      </p>
      <p>
        <strong>Suggested System Action:</strong> 
        <span style={{fontWeight: 'bold'}}>
          {icon} {actionText} ({action})
        </span>
      </p>
      
      {/* Visual Simulation of Blocking/Censoring */}
      {action === 'BLOCK' && (
        <div className="block-overlay">
            Content Blocked. This content violates the Extreme Offense policy.
        </div>
      )}
    </div>
  );
};

export default ResultCard;