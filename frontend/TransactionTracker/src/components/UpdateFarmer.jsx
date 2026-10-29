import { useRef } from "react"
import { getFarmer } from "../services/GetFarmerService";

export function UpdateFarmer({ onUpdate }) {

  const _id_ref = useRef(null);

  // Need a function to handle the add
  
  const handleGet = async () => {

    const farmer_id = _id_ref.current.value;
    
    const found = await getFarmer(farmer_id);

    if (found == -1)  {
      console.log('farmer not found');
    }


  }
  

  return (
    <div>
      <p>
        Search For Farmer By id:
      </p>
      <input type="search"
       placeholder="_id" 
       ref={_id_ref}
       />
       <button type="button" onClick={handleGet}>
        Search
       </button>
    </div>
  )

}