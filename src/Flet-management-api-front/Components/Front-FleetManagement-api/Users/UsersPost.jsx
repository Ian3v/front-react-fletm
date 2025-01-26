import React,{useState} from "react";
import {FormGet} from '../Components/FormGet'

export function UsersPost(){

    const [data, setData] = useState()
    const [email, setEmail] = useState()
    const [name, setName] = useState()
    const [password, setPassword] = useState()


    const inputs = [
        {
            name:'email',
            type:'email',
            label:'Email',
            placeholder:'email@x.com',
            required:true
        },
        {
            name:'name',
            type:'text',
            label:'name',
            placeholder:'Grace',
            required:true
        },
        {
            name:'password',
            type:'password',
            label:'Contrasenia',
            placeholder:'*********',
            required:true
        }
    ]



    const capturarInput= (e)=>{
        e.preventDefault();
        // console.log('UserPOst>>', e.target.id);
        
        if(e.target.id === 'email'){
            const emailCap = e.target.value;
            return setEmail(emailCap)
        }
        if(e.target.id === 'name'){
            const nameCap = e.target.value;
            return setName(nameCap)
            
        }
        if(e.target.id === 'password'){
            const passwordCap = e.target.value;
            return setPassword(passwordCap)
        }

    }

    const postApiData= async (e)=>{
        e.preventDefault()
        const newUser={
            email,
            name,
            password
        }

        //FETCH
        const response = await fetch(`http://localhost:666/users`, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(newUser),

        })


        const result = await response.json()
        // console.log("Result de lFetch POST ", result);
        setData(result)
    }

    return(
        <div className="container">
            <FormGet
                titulo={'Users Post: Crear Usuario'}
                data={data}
                getApiData={postApiData}
                capturarInput={capturarInput}
                inputs={inputs}
            />
        </div>
    )
}