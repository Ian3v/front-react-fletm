import React, { useState } from "react";
import { FormGet } from "../Components/FormGet";

export function TaxisGetFront() {
  const [data, setData] = useState();
  const [limit, setLimit] = useState(10);
  const [plate, setPlate] = useState();
  const [page, setPage] = useState(1);
  const inputsUnitarios = [
    {
        global_index:'global_index',
        id:'id',
        plate:'plate'
    }
  ]
  //* Inputs
  const inputs = [
    {
      name: "limit",
      label: "limite",
      type: "number",
      placeholder: "10",
      required: false,
    },
    {
      name: "plate",
      label: "Placa",
      type: "text",
      placeholder: "GH",
      required: true,
    },
    {
      name: "page",
      label: "Pagina",
      type: "number",
      placeholder: "1",
      required: false,
    },
  ];

  const capturarInput=(e)=>{
    console.info(e.target.id);
    const whoInput = e.target.id;

    //* #region Captuar y actulizar el valor de input a los estados
    if (whoInput === "limit") {
      const getLimit = e.target.value;
      return setLimit(getLimit);
    }

    if (whoInput === "plate") {
      const getPlate = e.target.value;
      return setPlate(getPlate.toUpperCase());
    }

    if (whoInput === "page") {
      const getPage = e.target.value;
      return setPage(getPage);
    }
    // #endregion
  }

  const getApiData = async (e) => {
    e.preventDefault();

    const url = `http://localhost:666/taxis`;
    const response = await fetch(
      `http://localhost:666/taxis?plate=${plate}&page=${page}&limit=${limit}`
    );

    const dataJson = await response.json();

    // #region Console
    console.log("TaxisGetMain> getApiData");
    console.log(`LINK> ${url}?plate=${plate}&page=${page}&limit=${limit}`);
    console.log(dataJson);
    // #endregion

    setData(dataJson);
  };


  return(
    <div className="container">
        <h2>Taxis Get 3 types</h2>
        <FormGet
            titulo={'Taxis Get'}
            inputs={inputs}
            getApiData={getApiData}
            capturarInput={capturarInput}
            data={data}
            page={page}
            paqRender={'taxisGet'}
            inputsUnitarios={inputsUnitarios}
        />
    </div>
  )
}
