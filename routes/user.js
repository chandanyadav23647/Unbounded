const express=require("express");
const passport=require("passport");
const router=express.Router();
// const User=require("../models/user.js");
const userController=require("../controllers/user.js");
const {saveRedirectUrl}=require("../middleware");


router.route("/signup")
.get(userController.createUserForm)
.post(userController.createUser);


router.route("/login")
.get(userController.loginForm)
.post(saveRedirectUrl,
passport.authenticate("local",{failureRedirect:"/login",failureFlash:true}),
userController.userLoggedIn );

router.get("/logout",userController.userLoggedOut);
module.exports=router;
