/** Takes
 * @returns {[Object]}
 */

export const addFarmer = async (farmer) => {
  const url = 'http://localhost:5001/api/farmers';

  
  try {
    const response = await fetch (url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(farmer)
    });

    const data = await response.json();

    return data;

  } catch(err) {
    console.error('Could not add farmer data', err.message);
  }
};

