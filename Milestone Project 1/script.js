"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  primaryNav.classList.toggle("is-open", !isExpanded);
});

primaryNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    primaryNav.classList.remove("is-open");
  });
});

const filterButtons = document.querySelectorAll(".filter-button");
const eventCards = document.querySelectorAll(".event-card");
const eventCount = document.querySelector("#event-count");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.filter;
    let visibleCount = 0;
    filterButtons.forEach((filter) => {
      const isActive = filter === button;
      filter.classList.toggle("is-active", isActive);
      filter.setAttribute("aria-pressed", String(isActive));
    });
    eventCards.forEach((card) => {
      const isVisible = category === "all" || card.dataset.category === category;
      card.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });
    eventCount.textContent = `${visibleCount} ${visibleCount === 1 ? "event" : "events"} to explore`;
  });
});

const dayTabs = document.querySelectorAll(".day-tab");
const schedulePanels = document.querySelectorAll(".schedule-panel");

dayTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => showScheduleDay(tab));
  tab.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextTab = dayTabs[(index + direction + dayTabs.length) % dayTabs.length];
    showScheduleDay(nextTab);
    nextTab.focus();
  });
});

function showScheduleDay(activeTab) {
  dayTabs.forEach((tab) => {
    const isActive = tab === activeTab;
    tab.classList.toggle("is-active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
    tab.tabIndex = isActive ? 0 : -1;
  });
  schedulePanels.forEach((panel) => {
    panel.hidden = panel.dataset.panel !== activeTab.dataset.day;
  });
}

const festivalStart = new Date("2027-05-22T09:00:00+05:30").getTime();
const countdownFields = {
  days: document.querySelector("#count-days"),
  hours: document.querySelector("#count-hours"),
  minutes: document.querySelector("#count-minutes"),
  seconds: document.querySelector("#count-seconds"),
};

function updateCountdown() {
  const remaining = festivalStart - Date.now();
  if (remaining <= 0) {
    Object.values(countdownFields).forEach((field) => { field.textContent = "00"; });
    return;
  }
  countdownFields.days.textContent = String(Math.floor(remaining / 86400000)).padStart(3, "0");
  countdownFields.hours.textContent = String(Math.floor((remaining / 3600000) % 24)).padStart(2, "0");
  countdownFields.minutes.textContent = String(Math.floor((remaining / 60000) % 60)).padStart(2, "0");
  countdownFields.seconds.textContent = String(Math.floor((remaining / 1000) % 60)).padStart(2, "0");
}

updateCountdown();
window.setInterval(updateCountdown, 1000);

const registrationDialog = document.querySelector("#registration-dialog");
const registrationForm = document.querySelector("#registration-form");
const registrationEvent = document.querySelector("#registration-event");
const registrationContent = document.querySelector("#registration-content");
const registrationSuccess = document.querySelector("#registration-success");
const registrationConfirmation = document.querySelector("#registration-confirmation");

function openRegistration(eventName = "") {
  registrationForm.reset();
  registrationContent.hidden = false;
  registrationSuccess.hidden = true;
  if (eventName) registrationEvent.value = eventName;
  registrationDialog.showModal();
  document.querySelector("#registration-name").focus();
}

document.querySelectorAll("[data-open-registration]").forEach((button) => {
  button.addEventListener("click", () => openRegistration());
});
document.querySelectorAll("[data-event]").forEach((button) => {
  button.addEventListener("click", () => openRegistration(button.dataset.event));
});
document.querySelector(".dialog-close").addEventListener("click", () => registrationDialog.close());
document.querySelector("[data-close-registration]").addEventListener("click", () => registrationDialog.close());
registrationDialog.addEventListener("click", (event) => {
  if (event.target === registrationDialog) registrationDialog.close();
});

registrationForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!registrationForm.reportValidity()) return;

  const formData = new FormData(registrationForm);
  const registration = {
    name: formData.get("name").trim(),
    email: formData.get("email").trim(),
    event: formData.get("event"),
    registeredAt: new Date().toISOString(),
  };
  const savedRegistrations = JSON.parse(localStorage.getItem("novaFestRegistrations") || "[]");
  savedRegistrations.push(registration);
  localStorage.setItem("novaFestRegistrations", JSON.stringify(savedRegistrations));
  registrationConfirmation.textContent = `${registration.name}, your spot for ${registration.event} is saved on this device. We can’t send a confirmation until registrations are connected to a server.`;
  registrationContent.hidden = true;
  registrationSuccess.hidden = false;
  document.querySelector("[data-close-registration]").focus();
});

document.querySelector("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  document.querySelector("#contact-feedback").textContent = "Thanks for your note! This demo isn't connected to an inbox yet — email novafest@riverton.edu to reach the organizers.";
  form.reset();
});
