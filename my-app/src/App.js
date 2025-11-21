import Table from "./Components/DataTable";
import DataProvider from "./context/DataProvider";

function App() {
  return (
    <DataProvider>
      <div className="p-4">
        <Table />
      </div>
    </DataProvider>
  );
}

export default App;
