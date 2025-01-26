import React, { useState } from "react";
import { FormGet } from "../Components/FormGet";

export function UsersGet() {
  const [limit, setLimit] = useState('10');
  const [page, setPage] = useState('1');
  const [data, setData] = useState([]);

  const getApiData = async (e) => {
    e.preventDefault();
    const response = await fetch(
      `http://localhost:666/users?limit=${limit}&page=${page}`
    );
    const dataJson = await response.json();

    setData(dataJson);
    // console.log('Datos de Users', dataJson);
  };
  
  const capturarInput = (e) => {
    const whoInput = e.target.id;

    if (whoInput === "limit") {
      const getLimit = e.target.value;
      return setLimit(getLimit);
    }
    if (whoInput === "page") {
      const getPage = e.target.value;
      return setPage(getPage);
    }
  };

  const inputs = [
    {
      name: "limit",
      label: "limite",
      type: "number",
      placeholder: "10",
      required: false,
    },
    {
      name: "page",
      label: "Pagina",
      type: "number",
      placeholder: "1",
      required: false,
    },
  ];
  const inputsUnitarios = [
    {
      global_index: "global_index",
      id: "id",
      name: "name",
      email: "email",
    },
  ];

  return (
    <div className="container">
      <h2>Users</h2>
      <FormGet
        titulo={"users Get"}
        inputs={inputs}
        getApiData={getApiData}
        capturarInput={capturarInput}
        data={data}
        paqRender={"usersGet"}
        inputsUnitarios={inputsUnitarios}
      />
    </div>
  );
}
