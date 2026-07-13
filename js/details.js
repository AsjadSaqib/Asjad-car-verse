const params = new URLSearchParams(window.location.search);

const id = Number(params.get("id"));

const car = cars.find(item => item.id === id);

if (car) {

    document.getElementById("carImage").src = car.image;
    document.getElementById("carImage").alt = car.name;

    document.getElementById("carName").textContent = car.name;
    document.getElementById("carBrand").textContent = "Brand: " + car.brand;
    document.getElementById("carPrice").textContent = "Price: " + car.price;

}
document.getElementById("carYear").textContent = car.year;
document.getElementById("carFuel").textContent = car.fuel;
document.getElementById("carEngine").textContent = car.engine;
document.getElementById("carHorsepower").textContent = car.horsepower;
document.getElementById("carTopSpeed").textContent = car.topSpeed;
document.getElementById("carTransmission").textContent = car.transmission;