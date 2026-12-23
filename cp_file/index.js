const express=require("express");
const path=require("path");
const methodOverride=require("method-override");
const mongoose=require("mongoose");
// const listings=require("./models/list.js");
// const Reviews=require("./models/review.js");
const ejsMate=require("ejs-mate");
const ExpressError=require("./ExpressError.js");
const app=express();
const port=8080;
const MONGO_URL="mongodb://127.0.0.1:27017/airBNB";
// const {listingSchema}=require("./Schema.js");
// const {reviewSchema}=require("./Schema.js");
const Listings=require("./routes/listings.js")
const reviews=require("./routes/reviews.js");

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

// const validateSchema=(req,res,next)=>{
// 	const {error}=listingSchema.validate(req.body,{abortEarly:false});
// 	if(error){
// 		const errMssg=error.details.map((el)=>el.message).join(",");
// 		return next(new ExpressError(400,errMssg));
// 	}
// 	next();
// };

// const validateReview=(req,res,next)=>{
// 	let {error}=reviewSchema.validate(req.body,{abortEarly:false});
// 	if(error){
// 		let errMsg=error.details.map((el)=>el.message).join(",");
// 		return next(new ExpressError(400,errMsg));
// 
// 	}
// 	next();
// }

app.use("/listings",Listings);
app.use("/listings/:id/review",reviews);

app.get("/",(req,res)=>{
	res.send("Welcome to AirBNB project.");
});

//show routes
// app.get("/listings",async (req,res)=>{
// 	let datas= await listings.find({});
// 	res.render("listings/listings",{datas});
// });

//add routes
// app.get("/listings/new",(req,res)=>{
// 	res.render("listings/newListings");	
// });
// 
// app.post("/",validateSchema,async (req,res)=>{
// 	let newListing=new listings(req.body.Listings);
// 	let results=await newListing.save();
// 	console.log("Successfully added one listings: ",results);
// 	res.redirect("/listings");
// });

//edit routes
// app.get("/listings/:id/edit",async(req,res)=>{
// 	let {id}=req.params;
// 	console.log(id);
// 	let data=await listings.findById({_id:id});
// 	res.render("listings/edit",{data});		
// });
// 
// app.patch("/listings/:id",validateSchema,async(req,res)=>{
// 	let {id}=req.params;
// 	console.log(req.body);
// 	let Listings=req.body.Listings;
// 	console.log(Listings);
// 	let results=await listings.findByIdAndUpdate(id,Listings,{returnDocument:"after"});
// 	console.log(results);
// 	res.redirect(`/listings/${id}/details`);
// });

//delete routes
// app.delete("/listings/:id/",async(req,res)=>{
// 	let {id}=req.params;
// 	if(!id){
// 		throw new ExpressError(400,"Invalid id");
// 	}
// 	let results=await listings.findByIdAndDelete(id);
// 	console.log("One listings get deleted: ",results);
// 	res.redirect("/listings");
// });

//detail routes
// app.get("/listings/:id/details",async(req,res)=>{
// 	let {id}=req.params;
// 	let data=await listings.findById({_id:id}).populate("review");
// 	if(!data){
// 		throw new ExpressError(400,"Invalid id/id ret null value.");
// 	}
// 	res.render("listings/detail",{data});
// });



//Review routes
// app.get("/listings/:id/review",(req,res)=>{
// 	let {id}=req.params;
// 	res.render("listings/review",{id});
// });
// 
// app.post("/listings/:id/review",validateReview,async(req,res)=>{
// 	let {id}=req.params;
// 	let newReview=new Reviews(req.body.review);
// 	let newRevResult=await newReview.save();
// 	let user=await listings.findById(id);
// 	let addReview=user.review.push(newRevResult);
// 	let result=await user.save();
// 	console.log(result);	
// 	res.redirect(`/listings/${id}/details`);
// });

//delete review
// app.delete("/listings/:id/review/:reviewId",async(req,res,next)=>{
// 	let {id,reviewId}=req.params;
// 	let review=await listings.findByIdAndUpdate(id,{$pull:{review:reviewId}},{returnDocument:"after"});
// 	await Reviews.findByIdAndDelete(reviewId);
// 	console.log(review);
// 	res.redirect(`/listings/${id}/details`);
// });

// app.use((req,res,next)=>{
// 	next(new ExpressError(404,"Page not found!"));
// });

app.use((err,req,res,next)=>{
	console.log("---ERROR---",err);
	let {statusCode=500,message="Something get wrong!"}=err;
	res.status(statusCode).render("listings/error",{message});
});
app.listen(port,()=>{
	console.log("Your server is running");
})
