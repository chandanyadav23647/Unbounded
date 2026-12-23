const express=require("express");
const router=express.Router({mergeParams:true});


const {validateReview,isLoggedin,isOwner,isReviewAuthor}=require("../middleware.js");
const reviewsController=require("../controllers/reviews.js")


//Create Review Form routes
router.route("/")
.get(isLoggedin,reviewsController.newReviewForm)

//Create Review routes
.post(isLoggedin,validateReview,reviewsController.addReview);

//delete review
router.delete("/:reviewId",isLoggedin,isReviewAuthor,reviewsController.destoryReview);

module.exports=router;
