const express=require("express");
const path=require("path");
const methodOverride=require("method-override");
const mongoose=require("mongoose");
const listings=require("./models/list.js");
const ejsMate=require("ejs-mate");

const app=express();
const port=8080;
const MONGO_URL="mongodb://127.0.0.1:27017/airBNB";

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({"extended":"true"}));
app.use(express.json());
app.use(methodOverride("_method"));
app.engine("ejs",ejsMate);

main().then(()=>{
	    console.log("Successfully connected to DB.");
}).catch((err)=>{
	    console.log(err);
});

async function main(){
	   await mongoose.connect(MONGO_URL);
}


app.get("/",(req,res)=>{
	res.send("Welcome to AirBNB project.");
});

//show routes
app.get("/listings",async (req,res)=>{
	let datas= await listings.find({});
	res.render("listings/listings",{datas});
});

//add routes
app.get("/listings/new",(req,res)=>{
	res.render("listings/newListings");	
});

app.post("/",async (req,res)=>{
	let newListing=new listings(req.body.Listings);
	let results=await newListing.save();
	console.log("Successfully added one listings: ",results);
	res.redirect("/listings");
});

//edit routes
app.get("/listings/:id/edit",async(req,res)=>{
	let {id}=req.params;
	let data=await listings.findById({_id:id});
	res.render("listings/edit",{data});		
});

app.patch("/listings/:id",async(req,res)=>{
	let {id}=req.params;
	let Listings=req.body.Listings;
	let results=await listings.findByIdAndUpdate(id,Listings,{returnDocument:"after"});
	console.log(results);
	res.redirect(`/listings/${id}/details`);
});

//delete routes
app.delete("/listings/:id/",async(req,res)=>{
	let {id}=req.params;
	let results=await listings.findByIdAndDelete(id);
	console.log("One listings get deleted: ",results);
	res.redirect("/listings");
});

//detail routes
app.get("/listings/:id/details",async(req,res)=>{
	let {id}=req.params;
	let data=await listings.findById({_id:id});
	res.render("listings/detail",{data});
});

app.use((req,res)=>{
	res.status(404).send("Page not found");
});
app.use((err,req,res,next)=>{
	console.log("---ERROR---",err.name);
	res.send("something wrong happend");
});
app.listen(port,()=>{
	console.log("Your server is running");
})
