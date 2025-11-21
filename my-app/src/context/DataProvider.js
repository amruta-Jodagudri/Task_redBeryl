import React, { useState } from "react";
import DataContext from "./DataContext";
import { data as mockData } from "../Data/MockData";

const DataProvider = ({ children }) => {
  const [globalFilter, setGlobalFilter] = useState("");
  const [tableData] = useState(mockData);

  return (
    <DataContext.Provider
      value={{
        globalFilter,
        setGlobalFilter,
        tableData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export default DataProvider;
