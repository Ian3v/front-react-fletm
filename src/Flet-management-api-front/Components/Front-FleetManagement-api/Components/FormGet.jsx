import React,{useEffect, useState} from "react";
import '../styles/FormGet.css'
import { RenderData } from "../Components/RenderData";

function RenderTrajectories({dataSet}){
    const dataSetTrajec = dataSet

    console.log('Desde RenderTrajectories', dataSetTrajec);
    return(
        <>
            {
                dataSet ?
                (
                    Object.keys(dataSet).map( (element, index)=>{
                return(
                    <div className="box-data" key={index}>
                        
                        {

                            Object.keys(dataSet[element]).map( (element,index)=>{
                                return(
                                    <p>{element}</p>
                                )
                            })

                        }
                    </div>
                );
            })
                ):<div></div>
            }
        </>
    )
}


function RenderData2({dataSet}){
    // console.log('Desde FormData>>>>>>>>>>>>>> ',dataSet);
    return(
        <div className="contenedorDatos">
        {

        dataSet ? 
        (
            Object.keys(dataSet).map( (element, index)=>{
                return(
                    <div className="box-data" key={index}>
                        {/* <p>
                            {dataSet[element].global_index}.- ID: {dataSet[element].id}
                        </p>
                        <p>{dataSet[element].name}</p> */}
                        {/* <p>PLACA: {data[element].plate}</p> */}
                        {

                        Object.keys(dataSet[element]).map( (element,index)=>{
                            return(
                                <>
                                    <p>{element}</p>
                                </>
                            )
                        })

                        }
                    </div>
                );
            })
        ) 

        : 
        
        (
            <div></div>
        )
        }
        </div>
    )
}

// function RenderDatos({dataSet, inputsUnitarios}){
//     const inpt= [...inputsUnitarios];

//     console.log('Desde RenderDatos inputsUnitarios', inpt);
//     return(
//         <div className="container_data">
//         <div className="contenedor-data-table">
//             {

//                 Object.keys(dataSet).map( (element, index)=>{

//                     console.log('======================')
//                     return(
//                         <ul className="contenedor-inputs-data">
//                             {

//                             Object.keys(inpt[0]).map( (ele, i)=>{

//                                 console.log('---------------')
//                                 const elementop = ele
//                                 console.log('++++++', dataSet[element][elementop])
//                                 return(
//                                     <li>{dataSet[element][elementop]}</li>
//                                 )
//                             })
//                             }
//                         </ul>
                    
//                     )
//                 })
//             }
//         </div>

//         </div>
//     )
// }


export function FormGet({
    titulo,
    inputs=[],
    getApiData,
    capturarInput,
    data=[],
    paqRender='',
    page=0,
    
    inputsUnitarios = [],
    values=[],
    userExisting=false,
    valueState=[],
    valuesUser=[]

})

{   
    // Es el state hook para poder usar la variable en value del input para poder eidtarlo
    const {valueInputState, setInputValue}= valueState
    const {name,email,setName, setEmail}= valuesUser
   
    const valuesForInput = {name:name, email: email}

    // console.log('%cformGet >','color:white;background:rgba(0, 255, 34, 0.63);border-radius:10px 10px;padding:1px:font-size:15px;');
    // console.log('<<<formGet valuesUser>>>>',valuesUser.name);
    // console.log('<<<formGet valuesUser>>>>',valuesUser.email);

//    console.info('`````````', values[0].id );
    
    const inputsUnitariosCap = [...inputsUnitarios]

    // // const dataSet = data
    const dataSet = JSON.parse(JSON.stringify(data));
 
    return(
        <div className="container-FormGet">
            <form className="box-FormGet" onSubmit={getApiData}>
                <h2>{titulo}</h2>
                {
                    inputs.map( (element, index, allArray)=>{   

                        {/* console.log('@@@@@@ valueInputState>>',valueInputState)  */}
                        return(
                            <div className="field-FormGet" key={index}>
                                <label for={inputs[index].name}><p>{inputs[index].label}</p> </label>
                                
                                {
                                userExisting === false ? 
                                <input
                                
                                    type={inputs[index].type}
                                    id={inputs[index].name}
                                    name={inputs[index].name}
                                    required={inputs[index].required}
                                    placeholder={inputs[index].placeholder}
                                    onChange={capturarInput}
                                    
                                /> 
                                :
                                <input
                                
                                    type={inputs[index].type}
                                    id={inputs[index].name}
                                    name={inputs[index].name}
                                    required={inputs[index].required}
                                    placeholder={inputs[index].placeholder}
                                    onChange={capturarInput}

                                    // value={valueInputState[0][(inputs[index].name)]}
                                    // value={inputs[index].value}
                                    value={valuesForInput[(inputs[index].name)]}
                                    />
                                }
                            
                            </div>
                        );
                    })
                }

                <div className="form-button">
                    <button type="submit" className="button-submit" >Enviar</button>
                </div>

            </form>

            <div className="container-data">
            {/* {
                paqRender === 'trajectories'? <RenderTrajectories  dataSet={dataSet}/> :<RenderData2 dataSet={dataSet} />
            } */}
                
            </div>

               {
                data.length > 0 ? 
                <RenderData 
                    className={data? 
                        'display-none'
                        : 'display'} dataSet={dataSet} inputsUnitarios={inputsUnitariosCap}/> 
               :
               <></>
               }
            

        </div>
    )
}  
