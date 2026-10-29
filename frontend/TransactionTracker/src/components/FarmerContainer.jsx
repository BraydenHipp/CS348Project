import { AddFarmer } from "./AddFarmer"
import { DeleteFarmer } from "./DeleteFarmer"
import { UpdateFarmer } from "./UpdateFarmer"
// in addfarmer you would add a prop if you want to send the data backup
export function FarmerContainer() {
  return (
    <div className="farmer-container">
      <p>
        Farmer Data
      </p>
      <p>
        Add New Farmer
      </p>
      <AddFarmer/> 
      <p>
        Delete Farmer By ID
      </p>
      <DeleteFarmer/>
      <p>
        Update Farmer
      </p>
      <UpdateFarmer/>
    </div>
  )
}