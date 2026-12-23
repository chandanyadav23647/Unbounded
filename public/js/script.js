(() => {
	  'use strict';

  const forms = document.querySelectorAll('.needs-validation');

  Array.from(forms).forEach(form => {
	    form.addEventListener('submit', event => {
	      if (!form.checkValidity()) {
	        event.preventDefault();
        event.stopPropagation();
      }

      form.classList.add('was-validated');
    }, false);
  });
})();

let withGst=document.querySelectorAll(".ex-GST");
let price=document.querySelectorAll(".price");

let toggler=document.querySelector("#switchCheckDefault");
console.log("clicked");
if(toggler){
	
  toggler.addEventListener("click",()=>{
  price.forEach((priceEl,index)=>{
	let gstEl=withGst[index];

	if(toggler.checked){	
		gstEl.style.display="block";
		priceEl.style.display="none";	

		let strAmt=priceEl.innerText.slice(20,29);
		let amt=strAmt.replaceAll(",","");
		let intAmt=parseInt(amt);
		let total=intAmt + (intAmt*18)/100;
		let tst=total.toLocaleString("en-IN");
		gstEl.innerHTML=`Price for 1/Nights <b>₹${tst}.(18% GST)</b>`;				
	}else{
		gstEl.style.display="none";	
		priceEl.style.display="block";	
	}
  });
});   
}

let navBtn=document.querySelector("#nav-btn");
let sidebar=document.querySelector(".slider");
let sidebarContent=document.querySelector(".slider-content");
let closeBtn=document.querySelector("#close-btn");

navBtn.addEventListener("click",()=>{
	sidebar.style.display="block";
	sidebarContent.style.display="inline";
	closeBtn.style.display="flex";
});

closeBtn.addEventListener("click",()=>{
	closeBtn.style.display="none";
	sidebar.style.display="none";
	sidebarContent.style.display="none";
});


let detailAvtar=document.querySelectorAll(".avtar_letter");
let username=document.querySelectorAll(".user");
// let fst_letter=username.toUpperCase().slice(16,17);

detailAvtar.forEach((el,idx)=>{
	
	let arr=[];
	for(let i=0;i<3;i++){
	    let tst=Math.floor((Math.random()*255))+1;
 	    arr[i]=tst;
	}
	el.style.backgroundColor=`rgb(${arr[0]},${arr[1]},${arr[2]})`;
	let fst_letter=username[idx].innerText.toUpperCase().slice(16,17);
	el.innerText=fst_letter;

});

let revAvtar=document.querySelectorAll(".rev_avtar");
let revUser=document.querySelectorAll(".rev_name");

revAvtar.forEach((el,idx)=>{
	el.innerText=revUser[idx].innerText.toUpperCase().slice(0,1);
});

// FOR toggle password 

let eyeIcon=document.querySelector(".fa-eye");
let slashEyeIcon=document.querySelector(".fa-eye-slash");
let password=document.querySelector("#password");

slashEyeIcon.style.display="none";

eyeIcon.addEventListener("click",()=>{
	eyeIcon.style.display="none";	
	slashEyeIcon.style.display="inline-block";
	password.type="text";
});


slashEyeIcon.addEventListener("click",()=>{
	slashEyeIcon.style.display="none";
	eyeIcon.style.display="inline-block";		
	password.type="password";
});
