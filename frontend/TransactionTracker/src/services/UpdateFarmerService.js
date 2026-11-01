
export const updateFarmer = async (farmer_id, new_name, new_start_year) => {
  const url = `http://localhost:5001/api/farmers/${farmer_id}`
  try {
    const response = await fetch(url, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ farmer_name: new_name, start_year: new_start_year })
    });

    if (!response.ok) {
      throw new Error(data.error || 'Update Failed');
    }

    const data = await response.json();

    return data;

  } catch (err) {
    console.error(err.messge);
  }
} 