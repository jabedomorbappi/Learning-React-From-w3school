
import { useState } from "react"

function FormsSubmit(){

const [name,setName]=useState("");



function handleChange(e){
    setName(e.target.value);
}

function handleSubmit(e){
    e.preventDefault();
    alert(name);

}


    return (

        <>

        <form onSubmit={handleSubmit}>

            <label>
                Enter Your Name: 

                <input type="text"
                value={name}
                onChange={handleChange} />
            </label>
            <input type="submit" />
        </form>
        
        
        </>
    )
}

export default FormsSubmit;