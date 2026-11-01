import { useRef } from "react"
import { useState } from "react";
import { getFarmer } from "../services/GetFarmerService";
import { updateFarmer } from "../services/UpdateFarmerService";


export function UpdateFarmer({ onUpdate }) {

  const _id_ref = useRef(null);
  const new_name_ref = useRef(null);
  const new_year_ref = useRef(null);
  const [error, setError] = useState('');


  const handleGet = async () => {
    setError('');

    const farmer_id = _id_ref.current.value;
    const farmer_name = new_name_ref.current.value;
    const farmer_start_year = new_year_ref.current.value;
    
    const found = await getFarmer(farmer_id);

    // Means farmer doesn't exist
    if (found == -1) {
      // Replace a pop up signifying the error (make another .jsx file and manage it with state)
      console.log('Farmer not found');
      
    } else {
      // Update the farmer
      const updated = await updateFarmer(farmer_id, farmer_name, farmer_start_year);

      if (onUpdate) {
        onUpdate(updated); // Pass it back up to parent
      }

    }

  }
  

  return (
    <div>
      <input
        type="search"
        placeholder="_id"
        ref={_id_ref}
      />
      <input
        type="search"
        placeholder="New Name"
        ref={new_name_ref}
      />
      <input
        type="search"
        placeholder="New Year"
        ref={new_year_ref}
      />
      <div>
        <button type="button" onClick={handleGet}>
          Submit
        </button>
      </div>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  )

}