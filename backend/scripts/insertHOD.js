const mongoose = require('mongoose');
const HOD = require('../models/HOD');
require('dotenv').config({ path: require('path').join(__dirname, '../.env') });

const hodData = {
  hodId: "HOD001",
  hodName: "Dr. Priya Sharma",
  secretPassword: "DataScience@2024",
  branch: "Data Science",
  education: "PhD in Data Science & Analytics"
};

const insertHOD = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    const existingHOD = await HOD.countDocuments();
    if (existingHOD === 0) {
      await HOD.create(hodData);
      console.log('HOD inserted successfully');
    } else {
      console.log('HOD already exists, skipping insertion');
    }
    
    process.exit(0);
  } catch (error) {
    console.error('Error inserting HOD:', error);
    process.exit(1);
  }
};

insertHOD();