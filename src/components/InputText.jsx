import { useEffect, useState } from "react";
import './css/InputText.css'

function InputText(){
    const [values, setValues] = useState("")
    const [submittedValue, setSubmittedValue] = useState([])
    const [isLoaded, setLoaded] = useState(false)

    useEffect(() => {
        const penyimpanan = localStorage.getItem('submittedValue')
            if(penyimpanan){
                setSubmittedValue(JSON.parse(penyimpanan));
                console.log(penyimpanan)
            }
            setLoaded(true)
    }, [])

    useEffect(() =>{
        if(isLoaded){
            localStorage.setItem('submittedValue',JSON.stringify(submittedValue));
            
        }
    },[submittedValue, isLoaded])


    function evenhandle(e){
        e.preventDefault()
        const trimmed = values.trim();
        const nextValues = [...submittedValue, values]
        
        if(trimmed.trim().length > 0){
            setSubmittedValue(nextValues)
            console.log(nextValues)
        }else{
            console.log("input kosong")
        }
    }

    function deleteItem(index){
        const nextValues = submittedValue.filter((item, i) => i !== index)
        setSubmittedValue(nextValues)
    }

    function inputan(){
        
        return(
            <>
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

            </>
        )
    }

    return(
        <>
            <div className="inputUser">
                <h2>Masukan barang belanjaan</h2>
                <form onSubmit={evenhandle} >
                    <input type="text" placeholder="type..." onChange={(e) => setValues(e.target.value)}></input>
                    <button type="submit">submit</button>
                </form>
                {inputan()}
            </div>

        </>
    )
}

export default InputText;