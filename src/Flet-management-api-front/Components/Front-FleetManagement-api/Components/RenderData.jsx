import React from "react";

export function RenderData({dataSet, inputsUnitarios = []}){

    // console.log("DATASEt desde RenderData> ", dataSet);
    const inpt= [...inputsUnitarios];
    const newData = JSON.stringify(dataSet)
    const newDataSet = [...dataSet]
    console.log('??????? RenderData>>', newData);
    // console.log('LONGITUD DE INPT> ', inpt.length);
    // console.log('Desde RenderDatos inputsUnitarios', inpt);
    return(
        <div className="container_data">
        <div className="contenedor-data-table">
            {

                Object.keys(dataSet).map( (element, index,allArray)=>{

                    return(


                        <ul className="contenedor-inputs-data" key={index}>

                            {

                            inpt.length > 0 ? (
                            Object.keys(inpt[0]).map( (ele, i)=>{

                                {/* console.log('---------------') */}
                                const elementop = ele
                                {/* console.log('++++++', dataSet[element][elementop]) */}
                                return(
                                    <li>{dataSet[element][elementop]}</li>
                                )
                            })
                            )
                            :
                           
                            <>{dataSet[element]}</>
                            }
                        </ul>
                    
                    )
                })
            }
        </div>

        </div>
    )
}