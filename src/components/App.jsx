import {useState, useEffect} from "react"
import React from "react";
import Header from "./Header";
import PlantPage from "./PlantPage";

function App() {
  const [plants, setPlants] =useState([])
  const [search, setSearch] = useState("")
  useEffect(() => {
    fetch("http://localhost:6001/plants")
    .then(r=> {
      if(!r.ok) {throw new Error("failed to get plants")}
      return r.json()
    })
    .then(data=> {
      console.log(data)
      setPlants(data)
  })
    .catch(error => console.log(error.message))
  }, [])
  //define function to add a new plant to the PlantPage
  const addPlant = newPlant => setPlants(previousPlants => [...previousPlants, newPlant])
  //define function to update plant Stock
  const updatePlants =  updatedPlants =>setPlants(previousPlants=> previousPlants.map(plant => plant.id === updatedPlants.id ? updatedPlants: plant))
  //filter plants by search query
  const displayedPlants = plants.filter((plant) =>(plant.name || "").toLowerCase().includes(search.toLowerCase()))
  return (
    <div className="app">
      <Header />
      <PlantPage plants={displayedPlants} addPlant={addPlant} 
      updatePlants={updatePlants} search={search} onSearch={setSearch}/>
    </div>
  );
}

export default App;
