require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const cloudinary =require('./config/cloudinary');

const app = express();

app.use(cors());
app.use(express.json());

//Check API
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Vita Fast Api running!',
  });
});

//Cloudinary connection
app.get('/api/cloudinary-test',async(req,res)=>{
    try
    {
        const result =await cloudinary.api.ping();
        res.status(200).json({
            success:true,
            message:'Cloudinary connected successfully',
            status:result.status,
        });
    }
    catch(error)
    {
        res.status(500).json({
            success:false,
            message:'Clodinary connection failed!',
            error:error.message,
        });
    }
});

//MongoDB Connection
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected Successfully!');
  } catch (error) {
    console.error('MongoDB Connection Failed ', error.message);
    process.exit(1);
  }
};

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running at Port :${PORT}`);
  });
};

startServer();
