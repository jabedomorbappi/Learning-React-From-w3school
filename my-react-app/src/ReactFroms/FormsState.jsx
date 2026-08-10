import { useState } from "react";



function FormsState(){
    const [name,setName]=useState("");

    function handleChange (e){
        setName(e.target.value);
    }




    return (

        <>
        <form >

        <label >
            Enter your Name: 

            <input type="text"
            value={name}
            onChange={handleChange} />
        </label>

        </form>

        <p>
            Current Vlaue :{name}
        </p>
        
        </>
    )
}

export default FormsState;
