const express = require('express');
const connectDB = require('./db');
const cors = require('cors');

const app = express();
app.use(express.json());


app.use(cors());

// Imports database models
const County = require('./models/County');
const Crop = require('./models/Crop');
const Farmer = require('./models/Farmer');
const Inventory = require('./models/Inventory');
const Plot = require('./models/Plot');
require('dotenv').config();
const mongoose = require('mongoose');
// Connect to MongoDB Atlas
connectDB();

const PORT = process.env.PORT || 5001;

app.get('/', (req, res) => {
  res.send('Server is up and running');
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', db: mongoose.connection.readyState === 1 });
});

// Get all farmers
app.get('/api/farmers', async (req, res) => {
  try {
    const farmers = await Farmer.find().sort({ farmer_name: 1}); 
    res.json(farmers);
  } catch (err) {
    res.status(500).json({ error: 'Server error fetching from farmers'});
  }
});

// Get a specific farmer 
app.get('/api/farmers:id', async (req, res) => {
  try {
    const farmer = await Farmer.findById(req.params.id);
    if (!farmer)  {
      return res.status(404).json({error : 'Farmer not found'});
    }
    return res.json(farmer);
  } catch (err) {
    console.log(err.message);
    res.status(400).json({error : err.message});
  }
});

// TODO do a put route and do the update right
// DONE
app.put('/api/farmers/:id', async (req, res) => {
  
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id)) {
      return res.status(400).json({ error: "Invalid Farmer ID" });
    }

    const farmer_name = req.body.farmer_name;
    const start_year = req.body.start_year;

    const updates = {}; // object to hold the updates
    if (typeof farmer_name === "string") {
      updates.farmer_name = farmer_name.trim();
    }
    
    if (start_year !== undefined) {
      updates.start_year = Number(start_year);
    }
    // Searches for the firs field (farmer id in this case)
    const farmer = await Farmer.findByIdAndUpdate(
      id,
      { $set: updates},
      { new: true, runValidators: true }
    );

    if (!farmer) {
      return res.status(404).json({error: "farmer not found"});
    }
    res.json(farmer);
  } catch (err) {
    res.status(400).json({error : err.message});
  }
})

// Get all crops
app.get('/api/crops', async (req, res) => {
  try {
    const crops = await Crop.find().sort({ crop_id: 1 })
    res.json(crops);
  } catch (err) {
    res.status(500).json({ error: 'Server error fetching from crops' })
  }
});

// Get all counties
app.get('/api/counties', async (req, res) => {
  try {
    const counties = await County.find().sort({ county_id: 1 })
    res.json(counties);
  } catch (err) {
    res.status(500).json({ error: 'Server error fetching from counties' })
  }
});

// Get all plots
app.get('/api/plots', async (req, res) => {
  try {
    const plots = await Plot.find().sort({ plot_id: 1 })
    res.json(plots);
  } catch (err) {
    res.status(500).json({ error: 'Server error fetching from plots' })
  }
});

// Get all inventory 
app.get('api/inventory', async (req, res) => {
  try {
    const inventory = await Inventory.find().sort({ crop_id: 1 })
    res.json(inventory);
  } catch (err) {
    res.status(500).json({ error: 'Server error fetching from inventory' })
  }
});

// TODO fix the post requests to not handle ID and then go over line by line how it works and take notes

app.post('api/plot', async (req, res) => {
  try {
    const {acreage, crop_id, farmer_id, total_bushels,
           harvest_date, planting_date, county_id, plot_id
    } = req.body;

    const newPlot = new Plot( {acreage, crop_id, farmer_id, total_bushels,
           harvest_date, planting_date, county_id, plot_id} );

    const savedPlots = await newPlot.save();

    res.status(201).json(savedPlots); // Success

  } catch (err) {
    res.status(400).json( {error: 'Invalid plot data'} )
  }
});


app.post('/api/farmers', async (req, res) => {
  try {

    const {_id, farmer_name, start_year} = req.body;
    const newFarmer = new Farmer( {_id, farmer_name, start_year});
    const savedFarmers = await newFarmer.save();
    res.status(201).json(savedFarmers);
  
  } catch (err) {
    res.status(400).json( {error: err.message} )
  }
})

app.post('api/inventories', async(req, res) => {
  try {

    const {farmer_id, crop_id, bushels} = req.body;
    const newInventory = new Inventory(farmer_id, crop_id, bushels);
    const savedInventory = await newInventory.save();
    res.status(201).json(savedInventory);

  } catch (err) {
    res.status(400).json( {error: 'Invalid inventory data'} )
  }
})

app.post('/api/crops', async(req, res) => {
  try {
    const {_id, crop_name} = req.body;
    const newCrop = new Crop( { _id, crop_name } );
    const savedCrops = await newCrop.save();
    res.status(201).json(savedCrops);
  } catch (err) {
    res.status(400).json( { error: err.message } )
  }
})

app.post('/api/counties', async(req, res) => {
  try {
    const {_id, county_name, area_sq_miles} = req.body;
    const newCounty = new County( { _id, county_name, area_sq_miles } );
    const savedCounty = await newCounty.save();
    res.status(201).json(savedCounty);
   } catch (err) {
    res.status(400).json( { error: err.message } )
  }
})


app.delete('/api/farmers/:id', async (req, res) => {
  try {
    const deleted = await Farmer.findByIdAndDelete(req.params.id);

    if (!deleted)  {
      return res.status(404).json({error : 'Farmer not found'});
    }

    res.json({message : 'farmer deleted', farmer : deleted});
  } catch (err) {
      console.error(err.message);
      res.status(400).json( {error: err.message} );
  }
})