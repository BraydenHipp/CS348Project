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

// Either get all farmers or get a range based on year
// /api/farmers or /api/farmers?min_year=2010&max_year=2020
app.get('/api/farmers', async (req, res) => {
  try {
    // these are what go into the optionally 
    const { min_year, max_year, name} = req.query; 
    const match = {};
    // do the aggregation here instead

    if (min_year || max_year) { // checks to see if 'min_year' or 'max_year' was set
      match.start_year = {};

      if (min_year) { // checks to see if min year was passed
        match.start_year.$gte = Number(min_year);
      }
      if (max_year) {
        match.start_year.$lte = Number(max_year);
      }
    }

    // rejects objects and blank searches become "" and get rejected
    if (typeof name === "string" && name.trim()) {
      // escapes all special characters (puts a \ in front of them)
      const safe = name.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      // tells mongoDB to match farmer_name against the regex and make it case insentitive
      match.farmer_name = { $regex: safe, $options: "i" };
    }
    // array destructuring
    // is equivalent to const farmers = await Farmer.find(match).sort({ farmer_name: 1 });
    // const stats = await Farmer.aggregate([...]);
    const [farmers, stats] = await Promise.all([
      Farmer.find(match).sort({ farmer_name: 1}),
      Farmer.aggregate([
        { $match : match},
        { $group: {
            _id: null,
            count: { $sum: 1 },
            avg_start_year: { $avg: '$start_year' }
          }
        }
      ])
    ]);

    // res.json({ farmers, stats: stats[0] || { count: 0 } });
    res.json({ farmers, stats: stats[0] || {count: 0} });
    
  } catch (err) {
    console.error("GET /api/farmers failed:", err);
    res.status(500).json({ error: 'Server error fetching from farmers'});
  }
});
// This endpoint gets all of the start years to populate the dropdowns
app.get('/api/farmers/start-years', async (req, res) => {
  try {
    const farmer_years = await Farmer.distinct('start_year')
    res.json(farmer_years);
  } catch (err) {
    console.log(err.message);
    res.status(400).json({error: err.message});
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