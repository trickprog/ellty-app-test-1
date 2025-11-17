import React from 'react';
import './CheckboxItem.css';

type CheckboxState = 
  | 'unchecked'
  | 'white-light-gray-check'
  | 'white-gray-check'
  | 'blue-white-check'
  | 'dark-blue-white-check'
  | 'blue-light-white-check';

interface CheckboxItemProps {
  id: string;
  label: string;
  checked: boolean;
  onChange: (id: string, checked: boolean) => void;
  variant?: 'default' | 'done';
  checkboxState?: CheckboxState;
}

export const CheckboxItem: React.FC<CheckboxItemProps> = ({
  id,
  label,
  checked,
  onChange,
  variant = 'default',
  checkboxState = 'unchecked'
}) => {
  const getCheckboxClass = () => {
    if (!checked) return '';
    return `checkbox-custom--${checkboxState}`;
  };

  return (
    <div className={`checkbox-item ${variant === 'done' ? 'checkbox-item--done' : ''}`}>
      <label className="checkbox-label">
        <span className="checkbox-text">{label}</span>
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(id, e.target.checked)}
          className="checkbox-input"
        />
        <span className={`checkbox-custom ${getCheckboxClass()}`}></span>
      </label>
    </div>
  );
};
