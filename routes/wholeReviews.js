const express=require("express");
const router=express.Router({mergeParams:true});

// const listings=require("../models/list.js");
// const Reviews=require("../models/review.js");
const {validateReview,isLoggedin,isOwner,isReviewAuthor}=require("../middleware.js");
const reviewsController=require("../controllers/reviews.js")
// const ExpressError=require("../ExpressError.js");


//Review routes

// router.get("/",isLoggedin,(req,res)=>{
// 	    let {id}=req.params;
//     res.render("listings/review",{id});
// });

router.get("/",isLoggedin,reviewsController.newReviewForm);

// router.post("/",isLoggedin,validateReview,async(req,res)=>{
// 	let {id}=req.params;
//     let newReview=new Reviews(req.body.review);
// 	newReview.author=req.user._id;
//     let newRevResult=await newReview.save();
// 	console.log(newRevResult);
//     let user=await listings.findById(id);
//     let addReview=user.review.push(newRevResult);
//     let result=await user.save();
//     console.log(result);
// 	req.flash("success", "New Review Created!");
//     res.redirect(`/listings/${id}/details`);
// });

router.post("/",isLoggedin,validateReview,reviewsController.addReview);
//delete review

// router.delete("/:reviewId",isLoggedin,isReviewAuthor,async(req,res,next)=>{
// 	let {id,reviewId}=req.params;
//     let review=await listings.findByIdAndUpdate(id,{$pull:{review:reviewId}},{returnDocument:"after"});
//     await Reviews.findByIdAndDelete(reviewId);
//     console.log(review);
// 	req.flash("success", "Review Get Deleted!");
//     res.redirect(`/listings/${id}/details`);
// });
router.delete("/:reviewId",isLoggedin,isReviewAuthor,reviewsController.destoryReview);

module.exports=router;
