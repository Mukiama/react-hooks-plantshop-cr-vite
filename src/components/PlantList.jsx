import React from "react";
import PlantCard from "./PlantCard";

function PlantList({plants, updatePlants}) {
  return (
    <ul className="cards">
        {plants.map(plant => <PlantCard key={plant.id}{...plant}
        updatePlants={updatePlants}/>)}
      </ul>
  );
}

export default PlantList;
