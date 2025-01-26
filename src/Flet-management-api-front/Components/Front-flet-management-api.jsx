import React, { useEffect, useState } from "react";
import "../styles/Front-fleet-management-api.css";
import { FrontTrajectoriesGet } from "./Front-FleetManagement-api/Trajectories-get/TrajectoriesGet";
import { UsersGet } from './Front-FleetManagement-api/Users/UsersGet';
import {TaxisGetFront} from './Front-FleetManagement-api/TaxisGet/TaxisGetFront'
import {UsersPost} from './Front-FleetManagement-api/Users/UsersPost'
import { UsersPatch } from "./Front-FleetManagement-api/Users/UsersPatch";
import {UsersDelete} from './Front-FleetManagement-api/Users/UsersDelete'

function CajaForm2({
  titulo,
  inputs = [],
  getApiData,
  capturarInput,
  data,
  page,
}) {
  // console.info('data desde main a componte form', data);

  return (
    <div className="container-CajaForm">
      <form className="box-form" onSubmit={getApiData}>
        <h2>{titulo}</h2>
        {inputs.map((element, index) => {
          return (
            <div className="form-field" key={index}>
              <label for={inputs[index].name}>{inputs[index].label}</label>
              <input
                type={inputs[index].type}
                id={inputs[index].name}
                name={inputs[index].name}
                required={inputs[index].required}
                placeholder={inputs[index].placeholder}
                onChange={capturarInput}
              />
            </div>
          );
        })}

        <div className="form-button">
          <button type="submit" className="buton-submit">
            Enviar
          </button>
        </div>
      </form>

      <div className="container-data">
        {data ? (
          Object.keys(data).map((element, index) => {
            return (
              <div className="box-data" key={index}>
                <p>
                  {data[element].global_index}.- ID: {data[element].id}
                </p>
                <p>PLACA : {data[element].plate}</p>
              </div>
            );
          })
        ) : (
          <div></div>
        )}
      </div>
    </div>
  );
}
function CajaForm() {
  return (
    <div className="container-CajaForm">
      <h2>Taxis Get</h2>

      <form
        className="box-form"
        action="http://localhost:666/taxis/"
        method="POST"
      >
        <div className="form-field">
          <label fro="name">name</label>
          <input
            type="text"
            id="name"
            name="name"
            required
            placeholder="name"
          />
        </div>

        <div className="form-field">
          <label fro="email">email</label>
          <input
            type="email"
            id="email"
            name="email"
            required
            placeholder="example@mail.co,"
          />
        </div>

        <div className="form-field">
          <label fro="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            required
            placeholder="Password"
          />
        </div>

        <div className="form-button">
          <button type="submit" className="buton-submit">
            Enviar
          </button>
        </div>
      </form>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
function TaxisGet() {
  const [data, setData] = useState();

  const [limit, setLimit] = useState();

  const [limitCha, setLimitCha] = useState();

  //Con esto Otenemos el input desde onChage y actualizamos el estado antes de hacer click en enviar
  const limitCapturadoFunc = (e) => {
    console.log(e.target.value);
    const limitEvent = e.target.value;
    setLimit(limitEvent);
  };

  //Funcion para Taxis Get, cuando se envia un limite
  const handleSubmit = async (e) => {
    e.preventDefault();

    //con ASYNC
    try {
      // Hacer la solicitud HTTP con fetch, que se ejecuta de forma asíncrona
      // const response = await fetch(`http://localhost:666/taxis?limit=${limit}`);
      const response = await fetch(`http://localhost:666/taxis?limit=${limit}`);
      console.log("Link de response >", limit);

      // Esperar la respuesta y convertirla a JSON
      const dataJson = await response.json();

      setData(dataJson);

      console.log("data<", dataJson);
      console.log("setData", data);
    } catch (e) {
      console.error("Error en la solicitud:", e);
    }
  };

  return (
    <div className="container container-CajaForm">
      <form
        className="box-form"
        onSubmit={handleSubmit}
        // action="http://localhost:666/taxis/"
        // method="GET"
      >
        <h2>Taxis taxis Get</h2>
        <div className="form-field">
          <label for="limit">Limit</label>
          <input
            type="text"
            id="limit"
            name="limit"
            required
            placeholder="Limit"
            onChange={limitCapturadoFunc}
          />
        </div>
        <div className="form-button">
          <button type="submit" className="buton-submit">
            Enviar
          </button>
        </div>
      </form>
      <div className="container-data">
        {data
          ? Object.keys(data).map((element, index, allArray) => {
              console.log(">>>>> Desde Map hmtl ", data[index]);

              return (
                <div className="box-data">
                  <p key={index}>
                    {index}.- Id : {data[index].id}
                  </p>

                  <p key={index}>Placa : {data[index].plate}</p>
                </div>
              );
            })
          : null}
      </div>
    </div>
  );
}

// * * * * -------------------------------- TAXIS GET ------------------------------- */
function TaxisGet2() {
  const [limit, setLimit] = useState();
  const [data, setData] = useState();

  const capturarInput = (e) => {
    const limitGet = e.target.value;
    setLimit(limitGet);
    // console.log("Taxis Get 2 LimitGet>", limitGet);
  };

  const getApiData = async (e) => {
    e.preventDefault();
    const response = await fetch(`http://localhost:666/taxis?limit=${limit}`);
    const dataJson = await response.json();

    setData(dataJson);
  };

  const inputs = [
    {
      name: "limit",
      label: "limit",
      type: "text",
      placeholder: "10",
      required: false,
    },
  ];

  return (
    <div className="container">
      <CajaForm2
        titulo={"Taxis Get con render separado"}
        inputs={inputs}
        getApiData={getApiData}
        capturarInput={capturarInput}
        data={data}
      />
    </div>
  );
}
/* -------------------------------------------------------------------------- */

/* ----------------------------- Taxis Get PLATE ---------------------------- */
//?SELECT * FROM taxis WHERE plate LIKE '%GH%' ORDER BY id LIMIT 10 OFFSET 1
//*http://localhost:666/taxis?plateParam=FGMG-3071&page=1&limit=10
// postman {{baseURL}}/taxis?{{plateParam}}={{plateQuery}}
//plateParam = plate
//plateQuery = GH

function TaxisGetPlate() {
  const [data, setData] = useState();
  const [plate, setPlate] = useState();
  const [page, setPage] = useState();

  const capturarInput = (e) => {
    const eValue = e.target;

    console.log("Evente quien es>>", eValue.id);
    console.log("valor", e.target.value);

    if (eValue.id === "plate") {
      const newPlate = e.target.value;
      return setPlate(newPlate.toUpperCase());
    }
    if (eValue.id === "page") {
      return setPage(e.target.value);
    }
  };

  const getApiData = async (e) => {
    e.preventDefault();

    console.log("getApiData funcoinando");

    const response = await fetch(
      `http://localhost:666/taxis?plate=${plate}&page=${page}&limit=10`
    );
    console.log(
      `LENK http://localhost:666/taxis?plate=${plate}&page=${page}&limit=10`
    );
    const dataJson = await response.json();

    setData(dataJson);
    console.log("dataJson", dataJson);
  };

  const inputs = [
    {
      name: "plate",
      label: "Placa",
      type: "text",
      placeholder: "OP",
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

  return (
    <div className="container">
      <CajaForm2
        titulo={"Taxis Get Plate: render separado"}
        inputs={inputs}
        getApiData={getApiData}
        capturarInput={capturarInput}
        data={data}
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */

//! * * * * * ----------------------------- TAXIS GET MAIN ----------------------------- */
function TaxisGetMain() {
  // #region Estados
  const [data, setData] = useState();
  const [limit, setLimit] = useState(10);
  const [plate, setPlate] = useState();
  const [page, setPage] = useState(1);
  // endregion

  // useEffect(() => {
  //   console.log("TaxisGetmain> Limit: ", limit);
  //   console.log("TaxisGetmain> Plate: ", plate);
  //   console.log("TaxisGetmain> Page: ", page);
  // }, [plate, page, limit]);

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

  //* Captuar el valor del input
  const capturarInput = (e) => {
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
  };

  // http://localhost:666/taxis?plateParam=gh&page=2&limit=10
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

  return (
    <div className="container">
      <h2>Taxis Get Main</h2>

      <CajaForm2
        titulo={"Taxis Get"}
        inputs={inputs}
        getApiData={getApiData}
        capturarInput={capturarInput}
        data={data}
        page={page}
        paqRender={"TaxisGet"}
      />
    </div>
  );
}

//! * * * * * -------------------------------------------------------------------------- */
export function FrontFleetManagementApi() {
  return (
    <div className="container ">
      <h2 className="h2-getTaxis">Fronted Fleet Management Api</h2>
      {/* <TaxisGet /> */}
      {/* <CajaForm /> */}
      {/* <div className="container-get container-getTaxis">
        <h2 className="h2-Get">Taxis Get</h2>
        <TaxisGet2 />
        <TaxisGetPlate />
        <TaxisGetMain />  
      </div> */}
      
      <div className="container-get container-getTaxis">
        <h2 className="h2-Get">Taxis Get</h2>
        <TaxisGetFront />
      </div>
      
      <div className="container-get container-getTrajectories">
        <h2 className="h2-Get">Trajectorires Get</h2>
        <FrontTrajectoriesGet />
      </div>

      <div className="container-get container-getUsers">
        
      <h2>Users GEt</h2>
        <UsersGet/>
        <UsersPost/>
        <UsersPatch/>
        <UsersDelete/>
      </div>

    </div>
  );
}
