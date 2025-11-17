import React, { useState } from "react";
import { CheckboxItem } from "./CheckboxItem";
import "./SimpleCheckboxList.css";

type SimpleCheckboxState =
  | "unchecked"
  | "white-light-gray-check"
  | "white-gray-check"
  | "blue-white-check"
  | "dark-blue-white-check"
  | "blue-light-white-check";

interface CheckboxPanelItem {
  id: string;
  checked: boolean;
  checkboxState?: SimpleCheckboxState;
}

interface SimpleCheckboxStateListProps {
  items: CheckboxPanelItem[];
  onItemChange: (id: string, checked: boolean) => void;
  variant?: "default" | "done";
}

export const SimpleCheckboxList: React.FC<SimpleCheckboxStateListProps> = ({
  items,
  onItemChange,
  variant = "default",
}) => {
  return (
    <div className="simple-checkbox-list">
      {items.map((item) => (
        <CheckboxItem
          key={item.id}
          id={item.id}
          label=""
          checked={item.checked}
          onChange={onItemChange}
          variant={variant}
          checkboxState={item.checkboxState}
        />
      ))}
    </div>
  );
};
