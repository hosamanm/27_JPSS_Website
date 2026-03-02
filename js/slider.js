/* =================================
JEEVANA PRAGATHI SEVA SAMSTE
Image Slider Script
================================= */

var images = [

"images/slider1.jpg",
"images/slider2.jpg",
"images/slider3.jpg",
"images/slider4.jpg",
"images/slider5.jpg"

];


var index = 0;


function slideShow(){

index++;

if(index >= images.length){

index = 0;

}

document.getElementById("slideImage").src = images[index];

}


setInterval(slideShow,3000);