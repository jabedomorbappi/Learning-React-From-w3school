import { useState } from 'react';


function MyForm() {
  const [inputs, setInputs] = useState({});

  const handleChange = (e) => {
    const name = e.target.name;
    // Handle checkboxes differently since they use 'checked' instead of 'value'
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    
    setInputs(values => ({ ...values, [name]: value }));
  };
  console.log("the value of inputs",inputs);
  console.log("type of inputs: ",typeof(inputs))

  return (
    <form>
      <label>First name:
        <input type="text" name="firstname" value={inputs.firstname || ""} onChange={handleChange} />
      </label>
      
      <label>Last name:
        <input type="text" name="lastname" value={inputs.lastname || ""} onChange={handleChange} />
      </label>

      {/* Added Email */}
      <label>Email:
        <input type="email" name="email" value={inputs.email || ""} onChange={handleChange} />
      </label>

      {/* Added Age (Number) */}
      <label>Age:
        <input type="number" name="age" value={inputs.age || ""} onChange={handleChange} />
      </label>

      {/* Added a Dropdown */}
      <label>Country:
        <select name="country" value={inputs.country || ""} onChange={handleChange}>
          <option value="">Select...</option>
          <option value="USA">USA</option>
          <option value="UK">UK</option>
          <option value="Canada">Canada</option>
        </select>
      </label>

      {/* Added a Checkbox */}
      <label>
        <input type="checkbox" name="subscribe" checked={inputs.subscribe || false} onChange={handleChange} />
        Subscribe to newsletter
      </label>

      <p>Current values: {JSON.stringify(inputs)}</p>
    </form>
  );
}

export default MyForm;
