const dotenv = require("dotenv"); 
dotenv.config(); 
const express = require("express");
const mongoose = require("mongoose"); 
const methodOverride = require("method-override");
const morgan = require("morgan");



const app = express();
app.set('view engine', 'ejs');

mongoose.connect(process.env.MONGODB_URI);
mongoose.connection.on("connected", () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});
const Car = require("./models/Car.js");

app.use(express.urlencoded({ extended: false }));
app.use(methodOverride("_method"));
app.use(morgan("dev")); 

app.get("/", async (req, res) => {
   res.render("index");
});

app.get("/cars", async (req, res) => {
  const allcars = await Car.find();
  // res.send("Welcome to the index page!");
    res.render("cars/index", { cars: allcars });
    
});
app.get("/cars/new", (req, res) => {
  res.render("cars/new");
  
});

app.get("/cars/:carId", async (req, res) => {
  const foundCar = await Car.findById(req.params.carId);
  res.render("cars/show", {car: foundCar});
});




app.get("/cars/:carId/edit", async (req, res) => {
  const foundCar = await Car.findById(req.params.carId);
  console.log(foundCar);
  res.render("cars/edit", { car: foundCar });
});

app.post("/cars", async (req, res) => {
  try {

    if (!req.body.color) {
      req.body.color = "";
    }
  req.body.isReadyToDrive = req.body.isReadyToDrive === "on";

  await Car.create(req.body);
   console.log(req.body);

  res.redirect("/cars");
  } catch (err) { 
    console.error(err);
    res.send("Error creating car.");
  } 
});

app.put("/cars/:carId", async (req, res) => {
  if (req.body.isReadyToDrive === "on") {
    req.body.isReadyToDrive = true;
  } else {
    req.body.isReadyToDrive = false;
  }
  
  await Car.findByIdAndUpdate(req.params.carId, req.body);

  res.redirect(`/cars/${req.params.carId}`);
});

app.delete("/cars/:carId", async(req, res) => {
  // res.send("This is the delete route");
  await Car.findByIdAndDelete(req.params.carId);
  res.redirect("/cars");
});





app.listen(3000, () => {
  console.log('Listening on port 3000');
});       