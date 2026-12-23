if(process.env.NODE_ENV !="production"){
	require("dotenv").config();
}

const express=require("express");
const path=require("path");
const methodOverride=require("method-override");
const mongoose=require("mongoose");
const ejsMate=require("ejs-mate");
const ExpressError=require("./ExpressError.js");
const session=require("express-session");
const MongoStore = require('connect-mongo').default;
const flash=require("connect-flash");
const passport=require("passport");
const LocalStrategy=require("passport-local");
const app=express();
const port=8080;
// const MONGO_URL="mongodb://127.0.0.1:27017/airBNB";
const db_URL=process.env.ATLAS_URL;
const listingRouter=require("./routes/listings.js")
const reviewRouter=require("./routes/reviews.js");
const userRouter=require("./routes/user.js");

const User=require("./models/user.js");

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({"extended":"true"}));
app.use(express.json());
app.use(methodOverride("_method"));


app.engine("ejs",ejsMate);

const storeOption={
	mongoUrl:db_URL,
	crypto:{
		secret:process.env.SECRET || "MysecretCode",	
	},
	touchAfter:24*3600,	
}
const store=MongoStore.create(storeOption);
store.on("error",(err)=>{
	console.log("ERROR IN MONGO STORE: ",err);
});
app.set({"trust proxy":1});

const sessionOptions={
	store,
	secret:process.env.SECRET || "MysecretCode",
	resave:false,
	saveUninitialized:false,
	cookie:{
		maxAge:1000*60*60*24*7,
		httpOnly:true,
		secure:false,
	}
};



async function main(){
	await mongoose.connect(db_URL);
}

main().then(()=>{
	console.log("Successfully connected to DB.");
}).catch((err)=>{
	console.log(err);
});

app.use(session(sessionOptions));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());


app.use("/",(req,res,next)=>{
	res.locals.successMsg=req.flash("success");
	res.locals.errMsg=req.flash("error");
	res.locals.currentUser=req.user;
	next();
});

app.use("/listings",listingRouter);
app.use("/listings/:id/review",reviewRouter);
app.use("/",userRouter);
// app.use("/login",userRouter);
app.get("/health", (req, res) => {
	  res.status(200).json({ status: "OK" });
});



// app.use(session(sessionOptions));
app.use((req,res,next)=>{
	next(new ExpressError(404,"Page not found!"));
});

app.use((err,req,res,next)=>{
	console.log("---ERROR---",err);
	let {statusCode=500,message="Something get wrong!"}=err;
	res.status(statusCode).render("listings/error",{message});
});
app.listen(port,()=>{
	console.log("Your server is running");
})
