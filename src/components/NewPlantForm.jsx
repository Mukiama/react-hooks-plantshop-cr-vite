import React from "react";
import {useState} from "react"

function NewPlantForm({addPlant}) {
  const [formData, setFormData] = useState({
    name: "",
    image: "",
    price: ""
  })

  //define onSubmit handler
  const handleSubmit = event => {
    event.preventDefault()
    const newPlant ={...formData}

    fetch("http://localhost:6001/plants", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(newPlant)
    })
    .then(r=> {
      if(!r.ok) {throw new Error("failed to add plant")}
      return r.json()
    })
    .then(newPlant => {
      addPlant(newPlant)
      setformData({
        name: "",
        image: "",
        price: ""
      })
    })//use prop to add new plant to state and clear useState
    .catch(error=> console.log(error.message))
  }
  //define onChange handler
  const handleChange = event =>{
    setFormData(previousData=> ({...previousData, [event.target.name]: event.target.value}))

  }
  return (
    <div className="new-plant-form">
      <h2>New Plant</h2>
      <form onSubmit={handleSubmit}>
        <input
            id="new-plant" 
            type="text" 
            name="name" 
            placeholder="Plant name"
            value={formData.name}
            onChange={handleChange} />
        <input 
            id="new-img"
            type="text" 
            name="image" 
            placeholder="Image URL"
            value={formData.image}
            onChange={handleChange} />
        <input 
            id="new-price"
            type="number" 
            name="price" 
            step="0.01" 
            placeholder="Price"
            value={formData.price}
            onChange= {handleChange} />
        <button type="submit">Add Plant</button>
      </form>
    </div>
  );
}

export default NewPlantForm;
