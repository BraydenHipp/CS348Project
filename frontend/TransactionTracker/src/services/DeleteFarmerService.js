// Take in a farmers ID as a parameter and deletes it
export const deleteFarmer = async (id) => {
  const url = `http://localhost:5001/api/farmers/${id}`
  
  try {
    const response = await fetch(url, {
      method: 'DELETE'
    });

    const data = response.json;
    return data;

  } catch(err) {
    console.error('Could not delete farmer data', err);
  }
}