const modal = document.getElementById("bookingModal");
const serviceTitle = document.getElementById("serviceTitle");
const bookingName = document.getElementById("bookingName");
const bookingLocation = document.getElementById("bookingLocation");
const serviceButtons = document.querySelectorAll(".book-service");
const closeModalBtn = document.getElementById("closeModalBtn");
const confirmBookingBtn = document.getElementById("confirmBookingBtn");
const clearAllBtn = document.getElementById("clearAllBtn");
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelectorAll(".navtabs");
const searchInput = document.getElementById("searchInput");
const serviceCards = document.querySelectorAll(".card");

let selectedService = "";
window.addEventListener("resize", () => {
  if (window.innerWidth > 768) {
    menuToggle.checked = false;
  }
});
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.checked = false;
  });
});

function openModal(service) {
  selectedService = service;
  serviceTitle.textContent = "Book " + service;
  modal.style.display = "flex";
}

function closeModal() {
  modal.style.display = "none";
  bookingName.value = "";
  bookingLocation.value = "";
  serviceTitle.textContent = "";
  selectedService = "";
}

serviceButtons.forEach((button) => {
  button.addEventListener("click", () => {
    openModal(button.dataset.service);
  });
});

closeModalBtn.addEventListener("click",closeModal);
window.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

function saveBooking(booking) {
  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
  bookings.push(booking);
  localStorage.setItem("bookings", JSON.stringify(bookings));
}

function displayBookings() {
  const bookingList = document.getElementById("bookingList");
  const bookings = JSON.parse(localStorage.getItem("bookings")) || [];
  if (bookings.length === 0) {
    clearAllBtn.style.display = "none";
    bookingList.innerHTML = `<p class = "no-booking">No bookings yet.</p>`;
    return;
  }
  clearAllBtn.style.display = "block";
  bookingList.innerHTML = "";
  bookings.forEach((booking, index) => {
    const bookingCard = document.createElement("div");
    bookingCard.classList.add("booking-card");
    bookingCard.innerHTML = `
        <h>${booking.service}</h>
        <p><strong>Name:</strong> ${booking.name}</p>
        <p><strong>Location:</strong> ${booking.location}</p>
        <p><strong>Date:</strong> ${booking.bookedAt}</p>

        <button class="delete-booking" data-index="${index}">Delete</button>
        `;
    const deleteButton = bookingCard.querySelector(".delete-booking");
    deleteButton.addEventListener("click", () => {
      deleteBooking(index);
    });
    bookingList.appendChild(bookingCard);
  });
}

function deleteBooking(index) {
  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
  bookings.splice(index, 1);
  localStorage.setItem("bookings", JSON.stringify(bookings));
  displayBookings();
}

function clearAllBookings() {
  const confirmDelete = confirm("Delete all bookings");
  if (!confirmDelete) {
    return;
  }
  localStorage.removeItem("bookings");
  displayBookings();
}

clearAllBtn.addEventListener("click",clearAllBookings);

function confirmBooking() {
  const name = bookingName.value.trim();
  const location = bookingLocation.value.trim();

  if (name === "") {
    alert("Please enter your name.");
    return;
  }
  if (location === "") {
    alert("Please enter your location.");
    return;
  }

  const booking = {
    service: selectedService,
    name: name,
    location: location,
    bookedAt: new Date().toLocaleString(),
  };
  saveBooking(booking);
  displayBookings();

  alert(
    `Booking Confirmed! \n\nService: ${selectedService}\nName: ${name}\nLocation: ${location}`,
  );
  closeModal();
}

confirmBookingBtn.addEventListener("click",confirmBooking);

displayBookings();

function searchServices() {
  const searchValue = searchInput.value.toLowerCase().trim();
  serviceCards.forEach((card) => {
    const serviceName = card.querySelector("p").textContent.toLowerCase();
    if (serviceName.includes(searchValue)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}
searchInput.addEventListener("input",searchServices);