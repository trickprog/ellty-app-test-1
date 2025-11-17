import React from 'react';
import { DoneButton } from './DoneButton';
import './DoneButtonPanel.css';

interface DoneButtonPanelProps {
  buttonCount?: number;
  onButtonClick: (id: string) => void;
}

export const DoneButtonPanel: React.FC<DoneButtonPanelProps> = ({ 
  buttonCount = 3,
  onButtonClick 
}) => {
  return (
    <div className="done-button-panel">
      {Array.from({ length: buttonCount }, (_, i) => (
        <DoneButton
          key={`done-${i + 1}`}
          id={`done-${i + 1}`}
          onClick={onButtonClick}
        />
      ))}
    </div>
  );
};
