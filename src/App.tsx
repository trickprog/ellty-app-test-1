import { useState } from "react";
import { DoneButtonPanel } from "./components/DoneButtonPanel";
import { CheckboxPanel } from "./components/CheckboxPanel";
import { PageListPanel } from "./components/PageListPanel";
import "./App.css";
import { SimpleCheckboxList } from "./components";

type CheckboxState =
  | "unchecked"
  | "white-light-gray-check"
  | "white-gray-check"
  | "blue-white-check"
  | "dark-blue-white-check"
  | "blue-light-white-check";

interface CheckboxItem {
  id: string;
  label: string;
  checked: boolean;
  checkboxState?: CheckboxState;
}

interface Page {
  id: string;
  label: string;
  checked?: boolean;
}

function App() {
  // Middle panel - All pages items with your exact specification
  const [middlePanelItems, setMiddlePanelItems] = useState<CheckboxItem[]>([
    {
      id: "middle-1",
      label: "All pages",
      checked: false,
      checkboxState: "unchecked",
    },
    {
      id: "middle-2",
      label: "All pages",
      checked: true,
      checkboxState: "white-light-gray-check",
    },
    {
      id: "middle-3",
      label: "All pages",
      checked: true,
      checkboxState: "white-gray-check",
    },
    {
      id: "middle-4",
      label: "All pages",
      checked: true,
      checkboxState: "blue-white-check",
    },
    {
      id: "middle-5",
      label: "All pages",
      checked: true,
      checkboxState: "dark-blue-white-check",
    },
    {
      id: "middle-6",
      label: "All pages",
      checked: true,
      checkboxState: "blue-light-white-check",
    },
    {
      id: "middle-7",
      label: "All pages",
      checked: true,
      checkboxState: "dark-blue-white-check",
    },
    {
      id: "middle-8",
      label: "All pages",
      checked: true,
      checkboxState: "white-light-gray-check",
    },
  ]);

  const [pages, setPages] = useState<Page[]>([
    { id: "all", label: "All pages", checked: false },
    { id: "page-1", label: "Page 1", checked: false },
    { id: "page-2", label: "Page 2", checked: false },
    { id: "page-3", label: "Page 3", checked: false },
    { id: "page-4", label: "Page 4", checked: false },
  ]);

  const handleDoneButtonClick = (id: string) => {
    console.log("Done button clicked:", id);
    alert(`Done button ${id} clicked!`);
  };

  const handleMiddlePanelChange = (id: string, checked: boolean) => {
    setMiddlePanelItems((items) =>
      items.map((item) => (item.id === id ? { ...item, checked } : item))
    );
  };

  const handlePageToggle = (pageId: string, checked: boolean) => {
    setPages((pages) =>
      pages.map((page) => (page.id === pageId ? { ...page, checked } : page))
    );
  };

  const handleDoneClick = () => {
    console.log("Done clicked!");
    alert("Done button clicked!");
  };

  return (
    <div className="app">
      <div className="app__container">
        <div>
          <DoneButtonPanel
            buttonCount={3}
            onButtonClick={handleDoneButtonClick}
          />
        </div>
        <div className="">
          <div className="app_list-container">
            <SimpleCheckboxList
              items={middlePanelItems}
              onItemChange={handleMiddlePanelChange}
            />
            <CheckboxPanel
              items={middlePanelItems}
              onItemChange={handleMiddlePanelChange}
            />
          </div>
        </div>
        <div className="app_page_panel">
          <PageListPanel
            pages={pages}
            onPageToggle={handlePageToggle}
            onDoneClick={handleDoneClick}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
