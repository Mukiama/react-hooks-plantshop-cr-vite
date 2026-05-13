import React from "react";

function PlantCard({id, name, image, price, inStock,  updatePlants}) {
  //define onClick event handler 
  //add fetch to event handler 
  const handleStock = () => {
    fetch(`http://localhost:6001/plants/${id}`,{
      method: "PATCH", 
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({inStock:!inStock})
    })
    .then(r=> {
      if (!r.ok) {throw new Error("failed to update plant shop")}
      return r.json()
    })
    .then(updatePlants)
    .catch(error => console.log(error.message))
  }
  return (
    <li className="card" data-testid="plant-item">
      <img src={image} alt={"plant name"} />
      <h4>{name}</h4>
      <p>Price: {price}</p>
      {true ? (
        <button onClick={handleStock}className="primary">In Stock</button>
      ) : (
        <button onClick={handleStock}>Out of Stock</button>
      )}
    </li>
  );
}

export default PlantCard;
