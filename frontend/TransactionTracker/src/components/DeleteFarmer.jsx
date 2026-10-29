import { deleteFarmer } from "../services/DeleteFarmerService";
import { useState } from "react";
import {useRef} from "react";

export function DeleteFarmer({ onDelete }) {
  
  const _id_ref = useRef(null);
  const [error, setError] = useState('');


  const handleDelete = async () => {
    setError('');
    
    const farmer_id = _id_ref.current.value;
    console.log(farmer_id);

    try {
      const saved = deleteFarmer(farmer_id);

      // reset the ref 
      _id_ref.current.value = '';

      if (onDelete) {
        onDelete(saved);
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
      <div>
        <button type="button" onClick={handleDelete}>
          Submit
        </button>
      </div>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  )



}