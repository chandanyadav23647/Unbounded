const listings=require("./models/list.js");
const Reviews=require("./models/review.js");
const {listingSchema,reviewSchema}=require("./Schema.js");
const ExpressError=require("./ExpressError.js");

module.exports.validateSchema=(req,res,next)=>{
			// console.log(req.body);
	       const {error}=listingSchema.validate(req.body,{abortEarly:false});
    if(error){
	            const errMssg=error.details.map((el)=>el.message).join(",");
        return next(new ExpressError(400,errMssg));
    }
    next();
};

 
module.exports.validateReview=(req,res,next)=>{
	        let {error}=reviewSchema.validate(req.body,{abortEarly:false});
    if(error){
	            let errMsg=error.details.map((el)=>el.message).join(",");
        return next(new ExpressError(400,errMsg));

    }
    next();
}
    
module.exports.isLoggedin= (req,res,next)=>{
	if(!req.isAuthenticated()){
		req.session.redirectUrl=req.originalUrl;
		req.flash("error","You must login to perform the any operation.");
		return res.redirect("/login");
	}
	next();	
};

module.exports.saveRedirectUrl=(req,res,next)=>{
	res.locals.redirectUrl=req.session.redirectUrl;
	return next();
}

module.exports.isOwner=async(req,res,next)=>{
	let {id}=req.params;
	let user=await listings.findById(id).populate("owner");
    if(!(user && user.owner._id.equals(res.locals.currentUser._id))){
	    req.flash("error","you don't have to Authority to perform this operation. ");
        return res.redirect(`/listings/${id}/details`);
    }
	next();
}

module.exports.isReviewAuthor=async(req,res,next)=>{
	let {id,reviewId}=req.params;
	let review=await Reviews.findById(reviewId);
	// console.log(review);
	if(!(review && review.author._id.equals(res.locals.currentUser._id))){
	    req.flash("error","you don't have to Authority to delete this review. ");
        return res.redirect(`/listings/${id}/details`);	
	}
	next();
}
