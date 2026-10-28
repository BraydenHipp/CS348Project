/**
 * Contains an input field for id, name, and start year as well as a button to send it
 */

import { addFarmer } from "../services/AddFarmerService";
import { useRef } from "react";
import { useState } from "react";


export function AddFarmer({ onAdded }) {

  const _id_ref = useRef(null);
  const name_ref = useRef(null);
  const start_year_ref = useRef(null);
  const [error, setError] = useState('');


  const handleAdd = async () => {
    setError('');
    // Get all the farmer data from each field
    const farmer_data = {
      _id : _id_ref.current.value,
      farmer_name : name_ref.current.value,
      start_year : Number(start_year_ref.current.value)
    };

    try {
      const saved = await addFarmer(farmer_data); // Calls the add farmer function in 'AddFarmerService'
      // clear the inputs
      _id_ref.current.value = '';
      name_ref.current.value = '';
      start_year_ref.current.value = '';
      
      // Checks whether the parent actually added an onAdded prop
      // If parent rendered onAdded with no prop nothing happens
      if (onAdded) {
        onAdded(saved); // Sends the data back up to the parent
      }

    } catch (err) {
      setError(err.message);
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
        placeholder="Farmer Name"
        ref={name_ref}
      />
      <input
        type="search"
        placeholder="Start Year"
        ref={start_year_ref}
      />
      <div>
        <button type="button" onClick={handleAdd}>
          Submit
        </button>
      </div>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  )
  // {error && <p style={{ color: 'red' }}>{error}</p>} displays the error message
}