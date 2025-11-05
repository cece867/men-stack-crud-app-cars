const mongoose = require("mongoose");


const carSchema = new mongoose.Schema({
   name: { type: String, required: true },
  isReadyToDrive: { type: Boolean, default: false },
  interior: [String], 
  fuelType:  String,      
  mileage:  Number

});

const Car = mongoose.model("Car", carSchema);  


module.exports = mongoose.model("Car", carSchema);