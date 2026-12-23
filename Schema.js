const Joi=require("joi");

module.exports.listingSchema=Joi.object({
	Listings:Joi.object({
		_id:Joi.string().hex().length(24),
		title:Joi.string().required(),
		description:Joi.string().required(),
		price:Joi.number().min(0).required(),
		location:Joi.string().required(),
		country:Joi.string().required(),
		image:Joi.string().allow("",null),
	}).required(),
});


module.exports.reviewSchema=Joi.object({
 review:Joi.object({
	comment:Joi.string().required(),
	ratings:Joi.number().min(1).max(5).required(),
 }).required(),
});
	   
