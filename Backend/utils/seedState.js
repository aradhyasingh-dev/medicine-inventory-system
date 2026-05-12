import mongoose from "mongoose";
import dotenv from "dotenv";
import State from "../models/State.js";

dotenv.config();

await mongoose.connect(process.env.MONGO_URI);

console.log("MongoDB Connected");

async function seedState(){

await State.deleteMany();

let states=[];

for(let i=1;i<=50;i++){

const state=await State.create({
name:`State ${i}`,
code:`ST${i}`
});

states.push(state);

}

console.log("States Inserted:",states.length);

process.exit();
}

seedState();