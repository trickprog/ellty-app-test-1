import React from 'react';
import './DoneButton.css';

interface DoneButtonProps {
  id: string;
  onClick: (id: string) => void;
}

export const DoneButton: React.FC<DoneButtonProps> = ({ id, onClick }) => {
  return (
    <button 
      className="done-button"
      onClick={() => onClick(id)}
    >
      Done
    </button>
  );
};
