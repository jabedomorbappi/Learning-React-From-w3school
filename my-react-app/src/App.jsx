import Vehicle from './Vehicle';
import Data1 from './Data1';
import Object1 from './Object1';
import Garage from './Garage';
import Destructing from './Destructing';
import Forms from './ReactFroms/Forms';
import './App.css';



let x=[1965,1965,1966]
let y={name:"Ford",model:"Mustang"}
const carInfo = {
  name: "Ford",
  model: "Mustang",
  color: "red",
  year: 1969
};

function App() {
  return (
    <div>
      <Vehicle brand="Ford" model="Mustang" color="red" />


      <Data1 years={x} carinfo={y} />
      <Object1 carinfo={carInfo}/>
      <Garage />


      <Destructing />
      <Forms />

    </div>
  );
}

export default App;