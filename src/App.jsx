import { useState } from "react";
import "./App.css";
import SimpleTable from "./components/SimpleUserForm/SimpleTable";
import SimpleUserForm from "./components/SimpleUserForm/SimpleUserForm";

function App() {
  const [persons, setPersons] = useState([]);

  return (
    <>
      <SimpleUserForm
        setPersons={setPersons}
        persons={persons}
      ></SimpleUserForm>
      <SimpleTable persons={persons}></SimpleTable>
    </>
  );
}

export default App;
