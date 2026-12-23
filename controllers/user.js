const User=require("../models/user.js");

module.exports.createUserForm= (req,res)=>{
	    res.render("user/signup.ejs");
}

module.exports.createUser= async(req,res,next)=>{
try{
	    let {username,email,password}=req.body;
    let newUser=new User({username:username,email:email});
    let registeredUser=await User.register(newUser,password);
	req.login(registeredUser,(err)=>{
		if(err){
			return next(err);
		}
    req.flash("success","Welcome to website.");
    res.redirect("/listings");
	});
   }catch(err){
	    req.flash("error",err.message);
        res.redirect("/signup");
   };
}
  
module.exports.loginForm= (req,res)=>{
	    res.render("user/login.ejs");
}

module.exports.userLoggedIn= (req,res)=>{
	    req.flash("success","Welcome back to website!");
    res.redirect(res.locals.redirectUrl || "/listings");
}

module.exports.userLoggedOut= (req,res,next)=>{
	    req.logout((err)=>{
	    if(err){
	         return next(err);
    }
    req.flash("success","User get logout successfully.");
    res.redirect("/listings");
    });
}

	   
