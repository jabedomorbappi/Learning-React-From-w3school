import { useState } from "react";

function SelecArea(){
    const [myCar,setMyCar]=useState('');

    const handleChange=(event)=>{
        setMyCar(event.target.value);
    }


    return (
        <>
        <form >

            <select value={myCar} onChange={handleChange}>
            <option value="Ford">Ford</option>
            <option value="Volvo">Volvo</option>
            <option value="Fiat">Fiat</option>

            </select>
        </form>

        <p>Currelt element select is : {myCar}</p>
        </>
    )

}

export default SelecArea;



