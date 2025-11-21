import React, { useContext } from "react";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";

import DataContext from "../context/DataContext";
import TableHeader from "./TableHeader";

const Table = () => {
  const { tableData, globalFilter } = useContext(DataContext);

  const contact = (row) => {
    return `${row.contactPerson.firstName} ${row.contactPerson.lastName}`;
  };

  const company = (row) => {
    return (
      <div>
        <strong>{row.company.name}</strong>
        <div className="text-sm text-color-secondary">{row.company.domain}</div>
      </div>
    );
  };

  return (
    <div className="card p-3 border-round shadow-5">
      <DataTable
        value={tableData}
        paginator
        rows={5}
        header={<TableHeader />}
        globalFilter={globalFilter}
        responsiveLayout="scroll"
        emptyMessage="No data found."
      >
        <Column field="id" header="ID" />
        <Column header="Company" body={company} />
        <Column header="Contact Person" body={contact} />
        <Column field="email" header="Email" />
        <Column field="phone" header="Phone" />
        <Column field="leadStatus" header="Status" />
        <Column field="createdAt" header="Created At" />
      </DataTable>
    </div>
  );
};

export default Table;
