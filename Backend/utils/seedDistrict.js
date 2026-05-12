import mongoose from "mongoose";
import dotenv from "dotenv";

import State from "../models/State.js";
import District from "../models/District.js";

dotenv.config();

await mongoose.connect(process.env.MONGO_URI);

console.log("MongoDB Connected");

const random = (arr) => arr[Math.floor(Math.random() * arr.length)];

async function seedDistrict(){

await District.deleteMany();

const states = await State.find();

if(states.length === 0){
console.log("❌ No states found. Run state seed first.");
process.exit();
}

let districts=[];

for(let i=1;i<=100;i++){

const state=random(states);

const district=await District.create({
name:`District ${i}`,
stateId: state._id
});

districts.push(district);

}

console.log("✅ Districts Inserted:",districts.length);

process.exit();
}

seedDistrict();