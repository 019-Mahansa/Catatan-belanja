import { useState } from "react";
import './css/InputText.css'

function InputText(){
    const [values, setValues] = useState("")
    const [submittedValue, setSubmittedValue] = useState([])

    function evenhandle(e){
        e.preventDefault()
        const nextValues = [...submittedValue, values]
        setSubmittedValue(nextValues)
        console.log(nextValues)
    }

    function deleteItem(index){
        const nextValues = submittedValue.filter((item, i) => i !== index)
        setSubmittedValue(nextValues)
    }

    return(
        <>
            <div className="inputUser">
                <h2>Masukan barang belanjaan</h2>
                <form onSubmit={evenhandle} >
                    <input type="text" placeholder="type..." onChange={(e) => setValues(e.target.value)}></input>
                    <button type="submit">submit</button>
                </form>
                <div className="output">
                    <ul>
                        {
                            submittedValue.map((value,key) =>(
                                <div key={key} className="list">
                                    <p>{value}</p>
                                    <button onClick={() => deleteItem(key)}>Delete</button>
                                </div>
                            ))
                        }
                    </ul>

                </div>
            
            </div>
        </>
    )
}

export default InputText;