
export function FarmerResults({ farmerData }) {
  // start with just getting the aggregation results
  return (  
    <div className="farmer-table-container">
      <table className="farmer-table">
        <thead>
          <tr>
            <th>id</th>
            <th>name</th>
            <th>start_year</th>
          </tr>
        </thead>
        <tbody>
          {farmerData.farmers.map((farmer) => (
            <tr key={farmer._id}>
              <td>{farmer._id}</td>
              <td>{farmer.farmer_name}</td>
              <td>{farmer.start_year}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="farmer-aggregate-stats">
        <p>
        Count: {farmerData.stats.count} Average Year: {farmerData.stats.avg_start_year}
        </p>

      </div>
    </div>
  );
}