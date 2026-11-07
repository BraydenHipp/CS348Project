
/**
 * @returns in json format a list of all the farmer start years
 */
export const getFarmerYears = async () => {
  const url = 'http://localhost:5001/api/farmers/start-years';

  try {
    const response = await fetch(url, {
      method: 'GET'
    });
  
    const data = await response.json();
    console.log(data);
    return data;

  } catch (err) {
    console.err(err.message);
  }
}

getFarmerYears();
