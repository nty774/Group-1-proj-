var acc = document.getElementsByClassName("accordion");
var i;

// console.log(acc);


// for (i = 0; i < acc.length; i++) {
//   acc[i].addEventListener("click", function() {
//     console.log(this);
//     console.log(i);
    
    
//     /* Toggle between adding and removing the "active" class,
//     to highlight the button that controls the panel */
//     this.classList.toggle("active");


//     /* Toggle between hiding and showing the active panel */
//     let panel = document.querySelector('.panel')
//     // var panel = this.nextElementSibling;
//     if (panel.style.display === "block") {
//       panel.style.display = "none";
//     //   acc.classList.toggle('active')
//     } else {
//       panel.style.display = "block";
//     }
//   });
// }

let seed1 = document.querySelector('.seed1')
let seed2 = document.querySelector('.seed2')
let seed3 = document.querySelector('.seed3')
let OneSimpleFruit = document.querySelector('.OneSimpleFruit')
let dryFruit = document.querySelector('.dryFruit')



let fruit1 = document.querySelector('.fruit1')
let fruit2 = document.querySelector('.fruit2')
let fruit3 = document.querySelector('.fruit3')
let TwoSimpleFruit = document.querySelector('.TwoSimpleFruit')
let threeDryFruits = document.querySelector('.threeDryFruits')





seed1.addEventListener('click',function(){
  fruit2.style.display="none"
  fruit3.style.display="none"
  TwoSimpleFruit.style.display="none"
  threeDryFruits.style.display="none"





     if (fruit1.style.display === "block") {
      fruit1.style.display = "none";
    //   acc.classList.toggle('active')
    } else {
      fruit1.style.display = "block";
    }
})

seed2.addEventListener('click',function(){
  fruit1.style.display="none"
  fruit3.style.display="none"
 


     if (fruit2.style.display === "block") {
      fruit2.style.display = "none";
    //   acc.classList.toggle('active')
    } else {
      fruit2.style.display = "block";
    }
})

seed3.addEventListener('click',function(){
  fruit1.style.display="none"
  fruit2.style.display="none"
  TwoSimpleFruit.style.display="none"
  threeDryFruits.style.display="none"

     if (fruit3.style.display === "block") {
      fruit3.style.display = "none";
    //   acc.classList.toggle('active')
    } else {
      fruit3.style.display = "block";
    }
})

OneSimpleFruit.addEventListener('click',function(){
   TwoSimpleFruit.style.display="none"
  threeDryFruits.style.display="none"
  
     if (TwoSimpleFruit.style.display === "block") {
      TwoSimpleFruit.style.display = "none";
    //   acc.classList.toggle('active')
    } else {
      TwoSimpleFruit.style.display = "block";
    }
})

dryFruit.addEventListener('click',function(){
     if (threeDryFruits.style.display === "block") {
      threeDryFruits.style.display = "none";
    //   acc.classList.toggle('active')
    } else {
      threeDryFruits.style.display = "block";
    }
})







// Qiz App