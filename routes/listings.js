const express=require("express");
const router=express.Router({mergeParams:true});
const {listingSchema,isLoggedin,validateSchema,isOwner}=require("../middleware.js");
const listingsController=require("../controllers/listings.js");
const multer=require("multer");

const {storage}=require("../configCloudinary");
const upload=multer({storage,limits:{fileSize:1024*1024*5} });
//show routes
//add routes

router.route("/")
.get(listingsController.showListings)
.post(isLoggedin,validateSchema,upload.single("Listings[image]"),listingsController.addNewListings);
// .post(upload.single("Listings[image]"),(req,res)=>{
	// res.send(req.file);
// });

//filter routes
router.get("/search",listingsController.filterListings);

router.get("/new",isLoggedin,listingsController.renderNewForm);


//edit routes
// router.get("/:id/edit",isLoggedin,isOwner,listingsController.renderEditForm);
router.route("/:id")
.get(isLoggedin,isOwner,listingsController.renderEditForm)
.patch(isLoggedin,isOwner,validateSchema,upload.single("image"),listingsController.updateListings)

//IMAGE EDIT ROUTE
.put(isLoggedin,isOwner,upload.single("listingImage"),listingsController.updateImage)

//delete routes
.delete(isLoggedin,isOwner,listingsController.destroyListings);

//detail routes
router.get("/:id/details",listingsController.showDetailsListings);


module.exports=router;
