
import { nav_bar, footer } from "./nav_footer.js";

// Display common navbar and footer
nav_bar("../../");
footer("../../");

// 1. Store all destinations in an array of objects

const trips = [
    {
        id: "islamabad",
        name: "Islamabad",
        year: 2024,
        date: "2 Oct 2024 – 10 Oct 2024",
        photos: 13,
        notes: "Memories from Islamabad and its famous mosque."
    },
    {
        id: "naran",
        name: "Naran Kaghan",
        year: 2024,
        date: "11 Oct 2024 – 22 Oct 2024",
        photos: 13,
        notes: "Mountains, lakes and beautiful natural views."
    },
    {
        id: "lahore",
        name: "Lahore",
        year: null,
        date: "Trip date not added",
        photos: 13,
        notes: "Historical places and local culture."
    },
    {
        id: "gilgit",
        name: "Gilgit",
        year: 2024,
        date: "23 Oct 2024 – 29 Oct 2024",
        photos: 13,
        notes: "Mountains and beautiful travel memories."
    },
    {
        id: "faisalabad",
        name: "Faisalabad",
        year: null,
        date: "Trip date not added",
        photos: 12,
        notes: "City sights and memories from Faisalabad."
    },
    {
        id: "peshawar",
        name: "Peshawar",
        year: null,
        date: "Trip date not added",
        photos: 12,
        notes: "Historical places and city memories."
    },
    {
        id: "quetta",
        name: "Quetta",
        year: null,
        date: "Trip date not added",
        photos: 12,
        notes: "Travel memories from Quetta."
    },
    {
        id: "kashmir",
        name: "Kashmir",
        year: null,
        date: "Trip date not added",
        photos: 12,
        notes: "Green valleys and beautiful mountain views."
    }
];

// Image folder location
const imageFolder = "../../assets/images/";

// Select HTML elements
const tripContainer = document.getElementById("trips");
const galleryContainer = document.getElementById("galleries");
const searchInput = document.getElementById("trip-search");
const yearSelect = document.getElementById("trip-year");
const sortSelect = document.getElementById("trip-sort");
const summary = document.getElementById("trip-summary");
const noResults = document.getElementById("no-results");


// 2. Display destination cards using forEach()

function displayTrips(list) {

    tripContainer.textContent = "";

    list.forEach(function (trip) {

        const card = document.createElement("a");
        card.classList.add("trip-card");
        card.href = "#gallery-" + trip.id;

        // Store destination ID in dataset
        card.dataset.id = trip.id;

        const image = document.createElement("img");
        image.alt = trip.name;

        if (trip.photos > 0) {
            image.dataset.src =
                imageFolder + trip.id + "-01.jpg";
            image.classList.add("lazy-image");
        }

        const details = document.createElement("div");
        details.classList.add("trip-details");

        const heading = document.createElement("h2");
        heading.textContent = trip.name;

        const date = document.createElement("p");
        date.textContent = trip.date;

        const photoCount = document.createElement("p");
        photoCount.classList.add("photo-count");
        photoCount.textContent = trip.photos + " Photos";

        details.appendChild(heading);
        details.appendChild(date);
        details.appendChild(photoCount);

        card.appendChild(image);
        card.appendChild(details);

        tripContainer.appendChild(card);
    });

    // Show message if no destination is found
    if (list.length === 0) {
        noResults.hidden = false;
    } else {
        noResults.hidden = true;
    }

    updateSummary(list);
    loadImages();
}


// 3. Display photo galleries dynamically

function displayGalleries() {

    galleryContainer.textContent = "";

    trips.forEach(function (trip) {

        const section = document.createElement("section");
        section.classList.add("gallery-section");
        section.id = "gallery-" + trip.id;

        const heading = document.createElement("h2");
        heading.textContent = trip.name + " Gallery";

        const notes = document.createElement("p");
        notes.classList.add("trip-notes");
        notes.textContent = trip.notes;

        const backLink = document.createElement("a");
        backLink.href = "#trips";
        backLink.classList.add("back-link");
        backLink.textContent = "← Back to trips";

        const photoGrid = document.createElement("div");
        photoGrid.classList.add("photo-grid");

        // Create gallery images using a loop
        for (let i = 1; i <= trip.photos; i++) {

            const image = document.createElement("img");

            let number = i;

            if (i < 10) {
                number = "0" + i;
            }

            image.dataset.src =
                imageFolder + trip.id + "-" + number + ".jpg";

            image.alt = trip.name + " photo " + i;
            image.classList.add("lazy-image");

            photoGrid.appendChild(image);
        }

        section.appendChild(backLink);
        section.appendChild(heading);
        section.appendChild(notes);
        section.appendChild(photoGrid);

        galleryContainer.appendChild(section);
    });

    loadImages();
}


// 4. Search and filter using filter()

function filterTrips() {

    const searchText = searchInput.value.toLowerCase();
    const selectedYear = yearSelect.value;

    const filteredTrips = trips.filter(function (trip) {

        const nameMatch =
            trip.name.toLowerCase().includes(searchText);

        const yearMatch =
            selectedYear === "" ||
            String(trip.year) === selectedYear;

        return nameMatch && yearMatch;
    });

    sortTrips(filteredTrips);
}


// 5. Sort destinations using sort()


function sortTrips(list) {

    const sortedTrips = [...list];
    const choice = sortSelect.value;

    if (choice === "name-asc") {

        sortedTrips.sort(function (a, b) {
            return a.name.localeCompare(b.name);
        });

    } else if (choice === "name-desc") {

        sortedTrips.sort(function (a, b) {
            return b.name.localeCompare(a.name);
        });

    } else if (choice === "photos-desc") {

        sortedTrips.sort(function (a, b) {
            if (b.photos !== a.photos) {
                return b.photos - a.photos;
            }
            return a.name.localeCompare(b.name);
        });

    } else if (choice === "photos-asc") {

        sortedTrips.sort(function (a, b) {
            if (a.photos !== b.photos) {
                return a.photos - b.photos;
            }
            return a.name.localeCompare(b.name);
        });
    }

    displayTrips(sortedTrips);
}



// 6. Event delegation and find()

tripContainer.addEventListener("click", function (event) {

    // Check whether a destination card was clicked
    const card = event.target.closest(".trip-card");

    if (card) {

        event.preventDefault();

        // Get destination ID from dataset
        const id = card.dataset.id;

        // Find the selected destination object
        const selectedTrip = trips.find(function (trip) {
            return trip.id === id;
        });

        if (selectedTrip) {

            const gallery = document.getElementById(
                "gallery-" + selectedTrip.id
            );

            gallery.scrollIntoView({
                behavior: "smooth"
            });
        }
    }
});


// 7. Calculate summary using reduce()

function updateSummary(list) {

    const totalPhotos = list.reduce(function (total, trip) {
        return total + trip.photos;
    }, 0);

    summary.textContent =
        "Destinations: " + list.length +
        " | Total Photos: " + totalPhotos;
}


// 8. Custom image lazy loading

let frameRequested = false;

function loadImages() {

    if (frameRequested === true) {
        return;
    }

    frameRequested = true;

    requestAnimationFrame(function () {

        const images = document.querySelectorAll("img[data-src]");

        images.forEach(function (image) {

            const position = image.getBoundingClientRect();

            if (position.top < window.innerHeight + 100 &&
                position.bottom > -100) {

                image.src = image.dataset.src;
                image.removeAttribute("data-src");
            }
        });

        frameRequested = false;
    });
}

// Check images when user scrolls or resizes the window
window.addEventListener("scroll", loadImages);
window.addEventListener("resize", loadImages);


// 9. Search, filter and sorting events

searchInput.addEventListener("input", filterTrips);
yearSelect.addEventListener("change", filterTrips);
sortSelect.addEventListener("change", filterTrips);


// Reset search and filters
document.getElementById("reset-filters")
    .addEventListener("click", function () {

        searchInput.value = "";
        yearSelect.value = "";
        sortSelect.value = "name-asc";

        filterTrips();
    });


// 10. Add a new trip

document.getElementById("add-trip-form")
    .addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("trip-name").value.trim();
        const start = document.getElementById("start-date").value;
        const end = document.getElementById("end-date").value;
        const notes = document.getElementById("new-trip-notes").value;

        if (name === "" || start === "" || end === "") {
            alert("Please fill in all required fields.");
            return;
        }

        if (end < start) {
            alert("End date cannot be before start date.");
            return;
        }

        const newTrip = {
            id: "newtrip" + trips.length,
            name: name,
            year: Number(start.substring(0, 4)),
            date: start + " – " + end,
            photos: 0,
            notes: notes
        };

        trips.push(newTrip);

        displayGalleries();
        filterTrips();

        document.getElementById("add-trip-form").reset();

        alert("New trip added successfully.");
    });


// 11. Display the page when it opens

displayGalleries();
filterTrips();
