import React, { useState, useEffect } from "react";
import { FormGet } from "./FormGet";
export function FormGetUserExist({
  titulo = "",
  inputsGetExist,
  getApiDataGetExist,
  capturarInputGetExist,
  userExist,
  dataUserExist=[],
  estadoUserExist

}) {

  const {userExisting, setUserExisting} = estadoUserExist
 


  const RenderDataSimple = () => {
    return (
      <>
        {dataUserExist.length > 0 ? (
         
          dataUserExist.map((element, index) => {
            return (
              <>
                <p>ID: {element.id}</p>
                <p>Nombre: {element.name}</p>
                <p>Email: {element.email}</p>
                {setUserExisting(true)}
              </>
            );
          })
        ) : (
          <>
          {setUserExisting(false)}
          {/* <p>No hay</p> */}
          </>
          
        )}
      </>
    );
  };

  return (  
    <>
      <FormGet
        inputs={inputsGetExist}
        getApiData={getApiDataGetExist}
        capturarInput={capturarInputGetExist}
        // data={dataUserExist}
      />
      <RenderDataSimple />
    </>
  );
}

// <div className="container-FormGet">

// <form className="box-FormGet" onSubmit={getApiDataGetExist}>
//     <h2>{titulo}</h2>
//     {

//         inputsGetExist.map( (element,index)=>{
//             return(
//                 <div className="field-FormGet" key={index}>
//                     <label for={inputsGetExist[index].name}><p>{inputsGetExist[index].label}</p></label>

//                     <input
//                         type={inputsGetExist[index].type}
//                         id={inputsGetExist[index].id}
//                         name={inputsGetExist[index].name}
//                         required={inputsGetExist[index].required}
//                         placeholder={inputsGetExist[index].placeholder}
//                         onChange={capturarInputGetExist}
//                     />

//                 </div>

//             )
//         })

//     }

//     <div className="form-button">
//         <button type="submit" className="button-submit">Enviar</button>
//     </div>

// </form>

// <div className="container-data">
//      {

//         {/* userExist ? (
//             <FormGet
//                 titulo={'Users Patch'}
//                 data={data}
//                 getApiData={patchApiData}
//                 capturarInput={capturarInput}
//                 inputs={inputs}
//             />
//         ) : (
//             <></>
//         ) */}
//     }
// </div>

// </div>
