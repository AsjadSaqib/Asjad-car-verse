const menuBtn = document.getElementById("menu-btn");
const navbar = document.querySelector(".navbar");

menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("active");
});

const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", function(){

    const searchValue =
    document.getElementById("searchInput").value;

    if(searchValue==""){

        alert("Please enter a car or brand name.");

    }else{

        alert("You searched for: " + searchValue);

    }

});
{
    name: "BMW M5",
    brand: "BMW",
    price: "$120,000",
    image: "images/cars/bmw-m5.jpg"
}