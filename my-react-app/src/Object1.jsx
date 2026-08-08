function Object1(props){
    return (
        <>
        <br />
        <h1>this is Object1 Component</h1>
        <h2>It is {props.carinfo.name} {props.carinfo.model}</h2>
        <p> It is {props.carinfo.color} and it is {props.carinfo.year}</p>
        </>
    )

}



export default Object1;