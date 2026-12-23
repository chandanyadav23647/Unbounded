const listings=require("../models/list.js");
const Reviews=require("../models/review.js");
const ExpressError=require("../ExpressError.js");

module.exports.newReviewForm=(req,res)=>{
	        let {id}=req.params;
    res.render("listings/review",{id});
};


module.exports.addReview= async(req,res)=>{
	    let {id}=req.params;
    let newReview=new Reviews(req.body.review);
    newReview.author=req.user._id;
    let newRevResult=await newReview.save();
    // console.log(newRevResult);
    let user=await listings.findById(id);
    let addReview=user.review.push(newRevResult);
    let result=await user.save();
    // console.log(result);
    req.flash("success", "New Review Created!");
    res.redirect(`/listings/${id}/details`);
}


module.exports.destoryReview= async(req,res)=>{
    let {id,reviewId}=req.params;
    let review=await listings.findByIdAndUpdate(id,{$pull:{review:reviewId}},{returnDocument:"after"});
    await Reviews.findByIdAndDelete(reviewId);
    // console.log(review);
    req.flash("success", "Review Get Deleted!");
    res.redirect(`/listings/${id}/details`);
}

