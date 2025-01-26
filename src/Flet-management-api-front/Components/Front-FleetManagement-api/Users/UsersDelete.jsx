
import React, { useEffect, useState } from 'react';
import { FormGet } from "../Components/FormGet";
import { FormGetUserExist } from '../Components/FormGetUserExist';

export function UsersDelete (){
    
    const [inputState, setInputState] = useState('') 
    const [data, setData] = useState('')

    /* ------------------------- Enviar a formualrio GET ------------------------ */
    const [userExisting, setUserExisting] = useState()
    const estadoUserExist = {userExisting, setUserExisting}

    const inputsGetExist=
    [{
        name:'name',
        label:'ID usuario',
        id:'name',
        type:'text',
        placeholder:'6',
        required:true,

    }
    ]

    useEffect( ()=>{
        console.info('Data', data);
    },[data])

    const getApiDataGetExist = async(e)=>{
        e.preventDefault()

        try{
            const response = await fetch(`http://localhost:666/usersExist?id=${inputState}`)
            console.log(`http://localhost:666/users/${inputState}`);
            const dataJson = await response.json()
            if(dataJson.length > 0) {
                setData(dataJson[0])
            }else{
                setData('')
            }

            console.log('dataJson>',dataJson);
        }catch(e){
            
        }
    }

    const capturarInput = (e)=>{
        console.log(e.target.value);

        setInputState(e.target.value)
    }

    /* ---------------------------------- Delte --------------------------------- */
    const deleteFunc= async(id)=>{

        try{
            const response = await fetch( `http://localhost:666/users/${id}`, {
                method: 'DELETE',
            })
            console.log('Usuario eliminado');
        }catch(e){

        }
    }

    return(
        <div className='container'>
            <h2>Delete User</h2>
            
            <FormGetUserExist   
                inputsGetExist={inputsGetExist}
                estadoUserExist={estadoUserExist}
                getApiDataGetExist={getApiDataGetExist}
                capturarInputGetExist={capturarInput}
            />

{
                data ? (
                    <>
                    
                    <p>{data.id}</p>
                    <p>{data.name}</p>
                    <p>{data.email}</p>
                    <button type="submit" onClick={()=> deleteFunc(data.id)}>Elimnar</button>
                    </>

                ):(
                    <h2>no hay usuario</h2>
                )
            }
        </div>
    )
}