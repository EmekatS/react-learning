const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Sample business data
const businesses = [
  {
    id: 1,
    name: "Dangote Cement",
    location: "Lagos",
    industry: "Manufacturing",
    phone: "+234-1-234-5678"
  },
  {
    id: 2,
    name: "First Bank Nigeria",
    location: "Lagos",
    industry: "Banking",
    phone: "+234-1-345-6789"
  },
  {
    id: 3,
    name: "MTN Nigeria",
    location: "Lagos",
    industry: "Telecommunications",
    phone: "+234-1-456-7890"
  }
];

// Routes
app.get('/api/businesses', (req, res) => {
  res.json(businesses);
});

app.get('/api/businesses/:id', (req, res) => {
  const business = businesses.find(b => b.id === parseInt(req.params.id));
  if (!business) return res.status(404).json({ error: 'Business not found' });
  res.json(business);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});