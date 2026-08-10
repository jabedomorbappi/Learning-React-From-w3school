import { useState } from "react";


function TextArea(){
    const [myText,setMyText]=useState("");

    function handleChange(e){
        setMyText(e.target.value);

    }

    return (
            <>

            <form >
                <label htmlFor="">
                    Write here :
                    <textarea 
                    value={myText}
                    onChange={handleChange}/>
                </label>

                <p>Current Value: {myText}</p>
            </form>
            
            </>

    )
}


export default TextArea;
