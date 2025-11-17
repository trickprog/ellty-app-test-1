import React from "react";
import "./PageListPanel.css";

interface Page {
  id: string;
  label: string;
  checked?: boolean;
}

interface PageListPanelProps {
  pages: Page[];
  onPageToggle?: (pageId: string, checked: boolean) => void;
  onDoneClick: () => void;
}

export const PageListPanel: React.FC<PageListPanelProps> = ({
  pages,
  onPageToggle,
  onDoneClick,
}) => {
  return (
    <div className="page-list-panel">
      <div className="page-list-panel__content">
        {pages.map((page, index) => (
          <>
            <div key={page.id} className="page-list-item">
              <label className="page-list-item__label">
                <span className="page-list-item__text">{page.label}</span>
                <span className="page-list-item__checkbox-custom"></span>
                <input
                  type="checkbox"
                  checked={page.checked || false}
                  onChange={(e) => onPageToggle?.(page.id, e.target.checked)}
                  className="page-list-item__checkbox-input"
                />
              </label>
            </div>
            {(index === 0 || index === pages.length - 1) && <hr className="hr-color"/>}
          </>
        ))}
      </div>
      <button className="page-list-panel__done-button" onClick={onDoneClick}>
        Done
      </button>
    </div>
  );
};
