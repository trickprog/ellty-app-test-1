import React from 'react';
import { CheckboxItem } from './CheckboxItem';
import './CheckboxPanel.css';

type CheckboxState = 
  | 'unchecked'
  | 'white-light-gray-check'
  | 'white-gray-check'
  | 'blue-white-check'
  | 'dark-blue-white-check'
  | 'blue-light-white-check';

interface CheckboxPanelItem {
  id: string;
  label: string;
  checked: boolean;
  checkboxState?: CheckboxState;
}

interface CheckboxPanelProps {
  items: CheckboxPanelItem[];
  onItemChange: (id: string, checked: boolean) => void;
  variant?: 'default' | 'done';
}

export const CheckboxPanel: React.FC<CheckboxPanelProps> = ({
  items,
  onItemChange,
  variant = 'default'
}) => {
  return (
    <div className="checkbox-panel">
      <div className="checkbox-panel__content">
        {items.map((item) => (
          <CheckboxItem
            key={item.id}
            id={item.id}
            label={item.label}
            checked={item.checked}
            onChange={onItemChange}
            variant={variant}
            checkboxState={item.checkboxState}
          />
        ))}
      </div>
    </div>
  );
};
