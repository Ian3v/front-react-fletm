import React, { useEffect, useState } from "react";
import { FormGet } from "../Components/FormGet";

export function FrontTrajectoriesGet() {
    const [taxiId, setTaxiId] = useState();
    const [date, setDate] = useState();
    const [data, setData] = useState([]);
    const inputsUnitarios=[
      
        {
          global_index: 'global_index',
          taxiId:'taxiId',
          timestamp:'timestamp',
          // date:'date',
          latitude:'latitude',
          longitude:'longitude',
          
      }
      
    ]
 

  const inputs = [
    {
      name: "taxiId",
      label: "Taxi ID",
      type: "text",
      placeholder: "6432",
      required: true,
    },
    {
      name: "date",
      label: "Fecha",
      type: "date",
      placeholder: "OP",
      required: true,
    },
  ];
  // localStorage.clear(); // Limpia todo el almacenamiento local

  const getApiData = async (e) => {
    e.preventDefault();

    const response = await fetch(
      `http://localhost:666/trajectories?taxiId=${taxiId}&date=${date}`
    );
    const dataJson = await response.json();
    // console.log('data>>', dataJson);
    // console.log('SubData >', dataJson);
    setData(dataJson);
  };

  const capturarInputOnChange = (e) => {
    e.preventDefault();

    const idValueInput = e.target.id;
    // console.log('>>', idValueInput);

    if (idValueInput === "taxiId") {
      return setTaxiId(e.target.value);
    }
    if (idValueInput === "date") {
      return setDate(e.target.value);
    }
  };

  useEffect(() => {
    // console.log("estate taxiId", taxiId);
  }, [taxiId]);
  useEffect(() => {
// console.log("useEffect date >", date);
  }, [date]);

  return (
    <div className="container">
      <h2>Trajectories Get Front</h2>
      <FormGet
        titulo={"Trajectories"}
        inputs={inputs}
        getApiData={getApiData}
        capturarInput={capturarInputOnChange}
        data={data}
        paqRender = {"trajectories"}
        inputsUnitarios={inputsUnitarios}
      />
    </div>
  );
} 
