// Apna WhatsApp number: country code + number, bina + ke (India: 919876543210)
const WHATSAPP_NUMBER = "919060983720";
const DECO_PRICE = 2000;
const MIN_HOURS = 3;

const $ = id => document.getElementById(id);

// "Hii" button ka link
$("hiiBtn").href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent("Hii");

// Aaj se pehle ki date select na ho
$("date").min = new Date().toISOString().split("T")[0];

// Car selection
const cars = document.querySelectorAll(".car");
let selected = cars[0];

// Cost = (ghante x rate) + decoration
function calcCost() {
  const hrs = Math.max(Number($("hours").value) || 0, MIN_HOURS);
  return hrs * Number(selected.dataset.rate) + ($("deco").checked ? DECO_PRICE : 0);
}

function showCost() {
  $("fareText").textContent = "Rs " + calcCost();
}

cars.forEach(c => {
  c.addEventListener("click", () => {
    cars.forEach(x => x.classList.remove("active"));
    c.classList.add("active");
    selected = c;
    showCost();
  });
});

["hours", "deco"].forEach(id => $(id).addEventListener("input", showCost));
showCost();

// Form submit: validation + WhatsApp message
$("bookingForm").addEventListener("submit", e => {
  e.preventDefault();

  const v = id => $(id).value.trim();

  if (!v("name") || !v("venue") || !v("dest") || !v("date") || !v("time")) {
    $("error").textContent = "Naam, pickup, venue, date aur time bharna zaroori hai.";
    return;
  }
  if (!/^[0-9]{10}$/.test(v("phone"))) {
    $("error").textContent = "Mobile number 10 digit ka hona chahiye.";
    return;
  }
  $("error").textContent = "";

  const msg =
    "Event Car Booking Request\n" +
    "Naam: " + v("name") + "\n" +
    "Mobile: " + v("phone") + "\n" +
    "Event: " + v("event") + "\n" +
    "Car: " + selected.dataset.name + "\n" +
    "Pickup: " + v("venue") + "\n" +
    "Venue: " + v("dest") + "\n" +
    "Date: " + v("date") + "\n" +
    "Time: " + v("time") + "\n" +
    "Ghante: " + Math.max(Number(v("hours")) || 0, MIN_HOURS) + "\n" +
    "Guests: " + (v("guests") || "-") + "\n" +
    "Decoration: " + ($("deco").checked ? "Haan" : "Nahi") + "\n" +
    "Estimated cost: Rs " + calcCost();

  window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg), "_blank");
});