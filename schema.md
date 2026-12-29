Plot(plot_id PK, crop_id FK, farmer_id FK, county_id FK, total_bushels, harvest_date, planting_date, acreage)
Farmer(farmer_id PK, farmer_name, start_year)
Crop(crop_id PK, crop_name)
County(county_id PK, county_name, area_sq_miles)
Inventory(farmer_id FK, crop_id FK, bushels)  -- PK(farmer_id, crop_id)
Note invenetory does not touch plot
