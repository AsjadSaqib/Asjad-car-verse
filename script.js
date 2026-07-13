// ===========================
// Mobile Menu
// ===========================

const menuBtn = document.getElementById("menu-btn");
const navbar = document.querySelector(".navbar");

if (menuBtn && navbar) {
    menuBtn.addEventListener("click", () => {
        navbar.classList.toggle("active");
    });
}


// ===========================
// Featured Cars
// ===========================

const featuredCars = document.getElementById("featuredCars");

if (featuredCars) {

    cars.forEach(car => {

        featuredCars.innerHTML += `

        <div class="car-card">

            <img src="${car.image}" alt="${car.name}">

            <div class="car-info">

                <h3>${car.name}</h3>

                <p><strong>Brand:</strong> ${car.brand}</p>

                <p><strong>Price:</strong> ${car.price}</p>

                <a href="car.html?id=${car.id}" class="btn">View Details</a>

            </div>

        </div>

        `;

    });

}


// ===========================
// Live Search
// ===========================

const searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        const value = this.value.toLowerCase();

        const cards = document.querySelectorAll(".car-card");

        cards.forEach(card => {

            const text = card.innerText.toLowerCase();

            if (text.includes(value)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });

}/* ===========================
   All Cars Page
=========================== */

const allCars = document.getElementById("allCars");

if (allCars) {

    cars.forEach(car => {

        allCars.innerHTML += `

        <div class="car-card">

            <img src="${car.image}" alt="${car.name}">

            <div class="car-info">

                <h3>${car.name}</h3>

                <p><strong>Brand:</strong> ${car.brand}</p>

                <p><strong>Year:</strong> ${car.year}</p>

                <p><strong>Price:</strong> ${car.price}</p>

                <a href="car.html?id=${car.id}" class="btn">
                    View Details
                </a>

            </div>

        </div>

        `;

    });

}
