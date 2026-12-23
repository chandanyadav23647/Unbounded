const express=require("express");
const router=express.Router({mergeParams:true});
// const ExpressError=require("../ExpressError.js");
// const listings=require("../models/list.js");

const {listingSchema,isLoggedin,validateSchema,isOwner}=require("../middleware.js");
const listingsController=require("../controllers/listings.js");


//show routes
// router.get("/",async (req,res)=>{
// 	let datas= await listings.find({});
//     res.render("listings/listings",{datas});
// });
router.get("/",listingsController.showListings);


//add routes
// router.get("/new",isLoggedin,(req,res)=>{
// 	 res.render("listings/newListings");
// });
router.get("/new",isLoggedin,listingsController.renderNewForm);


// router.post("/",validateSchema,isLoggedin,async (req,res)=>{
// 	let newListing=new listings(req.body.Listings);
// 	newListing.owner=req.user._id;
//     let results=await newListing.save();
//     console.log("Successfully added one listings: ",results);
// 	req.flash("success","New Listings Get Created!.");
// 	 	res.redirect("/listings");
// });

router.post("/",validateSchema,isLoggedin,listingsController.addNewListings);

//edit routes
// router.get("/:id/edit",isLoggedin,isOwner,async(req,res)=>{
// 	let {id}=req.params;
//     console.log(id);
//     let data=await listings.findById({_id:id});
// 	if(!data){
// 		req.flash("error","Requested listings try to edit doesn't exists.");
// 		res.redirect("/listings");
// 	}else{
//     	res.render("listings/edit",{data});	
// 	}
// });

router.get("/:id/edit",isLoggedin,isOwner,listingsController.renderEditForm);
    

// router.patch("/:id",isLoggedin,isOwner,validateSchema,async(req,res)=>{
// 	let {id}=req.params;
//     let Listings=req.body.Listings;
// 	let results=await listings.findByIdAndUpdate(id,Listings,{returnDocument:"after"});
// 	console.log(results);
// 	req.flash("success","Listings get updated. ");
// 	res.redirect(`/listings/${id}/details`);	
// });

router.patch("/:id",isLoggedin,isOwner,validateSchema,listingsController.updateListings);

//delete routes
// router.delete("/:id/",isLoggedin,isOwner,async(req,res)=>{
// 	    let {id}=req.params;
//     if(!id){
// 	        throw new ExpressError(400,"Invalid id");
//     }
//     let results=await listings.findByIdAndDelete(id);
//     console.log("One listings get deleted: ",results);
// 	req.flash("success","Listings Get Deleted.");// changes 
//     res.redirect("/listings");
// });

router.delete("/:id/",isLoggedin,isOwner,listingsController.destroyListings);

//detail routes
// router.get("/:id/details",async(req,res)=>{
// 	    let {id}=req.params;
//     let data=await listings.findById({_id:id}).populate({path:"review",populate:{path:"author"}}).populate("owner");
//     if(!data){
// 		req.flash("error","Requested Listings Doesn't Exists.");
// 		res.redirect("/listings");
//     }else{	
// 	    res.render("listings/detail",{data});
//     }
// });

router.get("/:id/details",listingsController.showDetailsListings);

module.exports=router;
