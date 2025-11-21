import React, { useContext } from "react";
import { InputText } from "primereact/inputtext";
import DataContext from "../context/DataContext";

const TableHeader = () => {
  const { globalFilter, setGlobalFilter } = useContext(DataContext);

  return (
    <div className="flex justify-content-between align-items-center">
      <h2 className="m-0">Data</h2>

      <span className="p-input-icon-left">
        <InputText
          type="search"
          placeholder="Global Search..."
          value={globalFilter}
          onChange={(e) => setGlobalFilter(e.target.value)}
        />
      </span>
    </div>
  );
};

export default TableHeader;
