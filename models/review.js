const mongoose=require("mongoose");

// async function main(){
// 	await mongoose.connect("mongodb://127.0.0.1:27017/airBNB");
// };

const reviewSchema=new mongoose.Schema({
	comment:String,
	ratings:{type:Number ,min:1,max:5, required:true},
	createdAt:{type:Date ,default:Date.now},
	author:{type:mongoose.Schema.Types.ObjectId,ref:"User"},
});

const Review=mongoose.model("review",reviewSchema);

// main().then(()=>{
// 	console.log("Connected to Review DB");
// }).catch((err)=>{
// 	console.log(err);
// });

module.exports=Review;


// const addReview= async()=>{
// 	let review=new Review({
// 		comment:"This is review",
// 		star:3,
// 	});
// 	const rev1=await review.save();
// 	console.log(rev1);
// }
// 
// addReview();
