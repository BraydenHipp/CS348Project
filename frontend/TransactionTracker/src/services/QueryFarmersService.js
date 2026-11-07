/**
 * 
 * @param {*} max a boolean
 * @param {*} min a boolean
 * @param {*} max_and_min a boolean 
 * @example only one of the 3 arguments should be true at a given time as it determines what url to use
 * @returns The farmer data in JSON format
 */
export const queryFarmers = async (min, max) => {


  let url = '';

  if (max && min) {
    url = `http://localhost:5001/api/farmers?min_year=${min}&max_year=${max}`;
  } else if (min) { // only min
    url = `http://localhost:5001/api/farmers?min_year=${min}`;
  } else if (max) {
    url = `http://localhost:5001/api/farmers?max_year=${max}`;
  }

  try {
    const response = await fetch(url, {
      method: 'GET'
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || 'couldn\'t query farmers');
  }

  return data;

  } catch (err) {
    console.error(err.message)
  }
}

