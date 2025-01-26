import React, { useEffect, useState } from "react";
import { FormGet } from "../Components/FormGet";
import { FormGetUserExist } from "../Components/FormGetUserExist";
import { useFormState } from "react-dom";

export function UsersPatch() {
  const [dataUserExist, setDataUserExist] = useState([]);
  const [data, setData] = useState([]);
  const [userExist, setUserExist] = useState(false);
  const [userId, setUserId] = useState();
  const [valuesData, setValuesData] = useState([]);

  const [userExisting, setUserExisting] = useState(false);

  const estadoUserExist = { userExisting, setUserExisting };

  /* ------------------------- //Estado para el value ------------------------- */
  const [valueInputState, setValueInputState] = useState([])
  const valueState = {valueInputState,setValueInputState}

  const [nameValue, setNameValue]= useState()
  const [emailValue, setEmailValue]= useState()

  const [idUser, setIdUser] = useState('')
  const [name, setName] = useState('')
  const [ email, setEmail]= useState('')
  const valuesUser = {name, setName, email, setEmail}



  const inputsGetExist = [
    {
      name: "userID",
      label: "ID Usario",
      id: "userID",
      type: "text",
      placeholder: "6",
      required: true,
    },
  ];

  const getApiDataGetExist = async (e) => {
    e.preventDefault();
    // console.log('<<<<< USERPATHC e', e.target.value)
    // console.log(`DESDE USERPATCH::http://localhost:666/usersExist?id=${userId}`)
    // const response = await fetch(`DESDE USERPATCH::localhost:666/usersExist?=${userId}`)
    const response = await fetch(
      `http://localhost:666/usersExist?id=${userId}`
    );
    const dataJson = await response.json();
    // console.log('DataJson encontro algo', dataJson.length);
    // console.log('DataJson encontro algo UserPatch>', dataJson);
    // console.log('%cdataJson >','color:white;background:rgba(0, 153, 255, 0.63);border-radius:10px 10px;padding:1px:font-size:15px;',dataJson);
    if (dataJson.length > 0) {
      setDataUserExist(dataJson);
      setUserExist(!userExist);
      // console.log('%c >','color:#25E882;font-size:15px;',dataJson[0]['name']);
      // console.log('%c >','color:#25E882;font-size:15px;',dataJson[0]['email']);
      
      //Llenar el estado para el value del formulario
      setValueInputState(dataJson)
      setIdUser(dataJson[0]['id'])
      // setName(dataJson[0]['name'])
      // setEmail(dataJson[0]['email'])
    } else {
      setDataUserExist([]);
    }
  };

  useEffect( ()=>{
    // console.log('%cdataUserExist >','color:white;background:rgba(0, 153, 255, 0.63);border-radius:10px 10px;padding:1px:font-size:15px;',dataUserExist);
    // console.log('%cdataUserExist >','color:white;background:rgba(0, 153, 255, 0.63);border-radius:10px 10px;padding:1px:font-size:15px;',dataUserExist[0].name);
    setName( dataUserExist.length >0 ?  dataUserExist[0]['name'] : '');
    setEmail( dataUserExist.length >0 ?  dataUserExist[0]['email'] : '');

  },[dataUserExist])

  const capturarInputGetExist = (e) => {
    e.preventDefault();
    // console.log('Capturando', e.target.value);
    if (e.target.id === "userID") {
      const newUserId = e.target.value;
      setUserId(newUserId);
    }
  };

  /* -------------------------------------------------------------------------- */

  const inputs = [
    {
      name: "name",
      label: "Nombre",
      id: "name",
      type: "text",
      placeholder: "NewName",
      required: true,
 
    },
    {
      name: "email",
      label: "Email",
      id: "email",
      type: "email",
      placeholder: "NewEmail@exmaple.com",
      required: true,
      
        
    },
  ];

  const patchApiData = async (e) => {
    e.preventDefault()
    console.log('%cUserPatch patchApiData >','color:#25E882;font-size:15px;',name);
    console.log('%cUserPatch patchApiData >','color:#25E882;font-size:15px;',email);
    console.log('%cUserPatch patchApiData >','color:#25E882;font-size:15px;',idUser);
    
    const idUserPatch = idUser
    const namePatch = name
    const emailPatch = email

    const updaData={
      id:idUserPatch,
      name:namePatch,
      email:emailPatch,
    }
    
    try{
      const response = await fetch(`http://localhost:666/users/${idUserPatch}`,
        {
          method: "PATCH",
          headers:{
            "Content-Type": "application/json"
          },
          body: JSON.stringify(updaData),
        }
      )
      
      if (!response.ok) {
        throw new Error(`Error en la petición: ${response.status}`);
      }
      
      const dataJson = await response.json()
      console.log("Respuesta del servidor (UserPatch)>", dataJson);
      
      // console.trace(dataJson)
      // debugger;

    }catch(err){

    }finally{

    }
   
    
  };

  const capturarInput = (e) => {
    e.preventDefault();
    // console.log('UserPatch capturarInput>', e.target.value);
    // console.log('UserPatch capturarInput>>', e.target.id);
    setValuesData(e.target.value);
    const whoInput = e.target.id
    console.log('()()()()()() valueInputState>>', valueInputState[0][whoInput]);

    
    if(whoInput === 'name'){
      setNameValue(e.target.value);
      setName(e.target.value);
    }

    if(whoInput === 'email'){
      setEmailValue(e.target.value);
      setEmail(e.target.value);
    }
  };

  useEffect( ()=>{
    // console.log('-_-_-_-_-_-_--_ Name values UserPatch>>', nameValue);
    // console.log('-_-_-_-_-_-_--_ Email values UserPatch>>', emailValue);
    // console.log('-_-_-_-_-_-_--_ ID values UserPatch>>', idUser);
  },[nameValue, emailValue])
  
  // useEffect( ()=>{
  //   setName(dataUserExist.name)
  //   setEmail(dataUserExist.email)
  // },[dataUserExist])
  return (
    <div className="container">
        <h2>Actualizar Usuario ID</h2>
      <FormGetUserExist
        inputsGetExist={inputsGetExist}
        getApiDataGetExist={getApiDataGetExist}
        capturarInputGetExist={capturarInputGetExist}     
        dataUserExist={dataUserExist}
        //SI esl usuario existe
        estadoUserExist={estadoUserExist}
      />
        {
            userExisting === true ? 
            <FormGet
                getApiData={patchApiData}
                capturarInput={capturarInput}
                valueState={valueState}
                data={data}
                inputs={inputs}
                userExisting={userExisting}

                valuesUser= {valuesUser}
             /> 
            :
            <p>Nada</p>
        }
    </div> 
  );
}
