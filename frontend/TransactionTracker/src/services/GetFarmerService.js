// This function will search for a farmer by ID 
// TODO Need to find a way to check whether it finds a farmer or not 
export const getFarmer = async (farmer_id) => {
  try {
    const url = `http://localhost:5001/api/farmers${farmer_id}`

    const response = await fetch(url, {
      method: 'GET'
    });

    if (!response.ok) {
      console.log('Not okay');
      return -1;
    }
    const data = response.json
    console.log(data);


    return data;
  } catch (err) {
    console.err(err.message)
  }
} 