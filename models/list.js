const mongoose=require("mongoose");
const Review=require("./review.js");

let listingSchema=new mongoose.Schema({
	title:{
		type: String,
		required:[true,'Is required to get know is which type of residents.']
	},
	description:{
		type:String,
		required:[true,'It is required to know client where is they going to stay.'],
		maxLength:100
	},
	image:{
		url:String,
		filename:String,
		// type:String,
		// required:true,
		// set: (v)=> 
		// 	v===""
		// 	?"https://plus.unsplash.com/premium_photo-1733342586521-6d04831831bd?q=80&w=2072&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
		// 	:v,	
		// default:"https://plus.unsplash.com/premium_photo-1733342586521-6d04831831bd?q=80&w=2072&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
	},
	price:{
		type:Number,
		required:[true,'Price is mandotory for listing product.']
	},
	location:{
		type:String,
		required:[true,'It is required because client want to know where your residents is situtated.'],
		maxLength:100
	},
	country:{
		type:String,
		required:[true,'For filter the results based on country is required.']
		,maxLength:20
	},
	review:[
		{type:mongoose.Schema.Types.ObjectId,
		ref:"review"
		}
	],
	owner:{
		type:mongoose.Schema.Types.ObjectId,
		ref:"User"
	},
	geometry: {
	  type: {
	  type: String, 
      enum: ['Point'],
      required: true
    },
    coordinates: {
	  type: [Number],
      required: true
    }
	},
	category:{
		type:String,
		enum:['Alpine Chalet','Private Room','Entire Room','Snowy','Igloo House','Villa','Forest House'],
		required: true
	},
});

listingSchema.post("findOneAndDelete",async(data)=>{
	if(data && data.review && data.review.length>0){
		const delReview=await Review.deleteMany({_id:{$in:data.review}});
		console.log("Review get deleted with listings: ",delReview);
	}	
});
let listings=mongoose.model("listing",listingSchema);


module.exports=listings;
