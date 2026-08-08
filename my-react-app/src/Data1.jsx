


function Data1(props){


    return (
        <>
              <br />
        <h1>this is Data1 Component</h1>
        <h2>My Favorite car is {props.carinfo.name} {props.carinfo.model}! </h2>
        <p>But it has to from {props.years[0]},{props.years[1]}, or {props.years[2]}. </p>
        </>

    );
}


export default Data1;