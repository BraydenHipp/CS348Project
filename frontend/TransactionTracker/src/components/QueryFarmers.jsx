import { getFarmerYears } from "../services/GetFarmerYearsService";
import { queryFarmers } from "../services/QueryFarmersService";
import { FarmerResults } from "./FarmerResults";
import { useEffect } from "react";
import { useState } from "react";
// TODO figure out how to pass state from create update or delete operation to the useeffect to update the years (or dont)
export function QueryFarmers({ onQuery }) {

  const [years, setYears] = useState([]);
  const [startYear, setStartYear] = useState([]);
  const [endYear, setEndYear] = useState([]);
  const [farmerData, setFarmerData] = useState(null); // start farmer data as null so it doesn't render immediately
  const [refreshYears, setRefreshYears] = useState(0);

  useEffect(() => {
    async function loadYears() {
      try {
        const data = await getFarmerYears();
        setYears(data);
      } catch (err) {
        console.error('Failed to load years', err);
      }
    }
    loadYears();
  }, [refreshYears]);

  // do the on search logic here
  // access the start and end years and check which url to use
  // retrieve the data
  // render to page as a table
  
  const loadFarmers = async () => {
    try {
      let farmers_stats;
      setRefreshYears(refreshYears + 1);

      if (startYear && !endYear) { // only min was passed
        farmers_stats = await queryFarmers(startYear, false);        
      } else if (!startYear && endYear) { // only max was passed
        farmers_stats = await queryFarmers(false, endYear); 
      } else if (startYear && endYear) { // max and min passed
        farmers_stats = await queryFarmers(startYear, endYear);
      }
      setFarmerData(farmers_stats);
      
      
      if (onQuery) {
        onQuery(farmers_stats); // pass back up to the parent container
      }
      
      
    } catch (err) {
      console.error(err.message);
    }
  }

  return (
    <div>
      <select
       name="start-year"
       value={startYear}
       onChange={(e) => setStartYear(e.target.value)}
      >
        <option value="">Start Year</option>
        {years.map((year) => ( // acts like a loop that creates a new UI element for every item in the list
          <option key={year} value={year}>
            {year}
          </option>
        ))}
      </select>

      <select 
        name="end-year"
        value={endYear}
        onChange={(e) => setEndYear(e.target.value)}
        >
        <option value="">End Year</option>
        {years.map((year) => (
          <option key={year} value={year}>
            {year}
          </option>
        ))}
      </select>

      <div>
        <button onClick={loadFarmers} type="button"> Query </button>

        {farmerData && <FarmerResults farmerData={farmerData}/>}
      </div>
      


    </div>
  )
}