import {useState, useEffect} from "react"
import React from "react";
import NewPlantForm from "./NewPlantForm";
import PlantList from "./PlantList";
import Search from "./Search";

function PlantPage({plants, addPlant, updatePlants, search, onSearch}) {
  // console.log("component loaded")


  return (
  
    <main>
      <NewPlantForm addPlant={addPlant}/>
      <Search search={search} onSearch= {onSearch}/>
      <PlantList plants={plants} updatePlants={updatePlants}/>
    </main>
  );
}

export default PlantPage;
