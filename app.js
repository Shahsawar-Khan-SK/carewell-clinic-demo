"use strict";

const services = [
  {
    name: "General Medicine",
    department: "General Medicine",
    icon: "medical",
    description: "For checkups, everyday concerns, and ongoing health needs. Expect time to talk, practical guidance, and a plan you understand.",
    fee: "Demo estimate: $95",
    badge: "Insurance welcome",
    keywords: ["checkup", "primary care", "cold", "fever", "wellness", "preventive", "annual exam"]
  },
  {
    name: "Pediatrics",
    department: "Pediatrics",
    icon: "child",
    description: "Friendly care for infants, children, and teens, from well visits to common illnesses, with room for parents’ questions.",
    fee: "Demo estimate: $90",
    badge: "Family focused",
    keywords: ["child", "baby", "teen", "vaccination", "growth", "school", "fever"]
  },
  {
    name: "Dental Care",
    department: "Dental Care",
    icon: "tooth",
    description: "Comfort-first checkups, cleanings, and everyday dental care. We’ll explain each step and help you feel at ease.",
    fee: "Demo estimate: $125",
    badge: "New patients",
    keywords: ["tooth", "teeth", "cleaning", "toothache", "gum", "dental"]
  },
  {
    name: "Dermatology",
    department: "Dermatology",
    icon: "skin",
    description: "Support for skin, hair, and nail concerns, with a careful assessment and clear options for what to do next.",
    fee: "Demo estimate: $120",
    badge: "Specialist care",
    keywords: ["skin", "rash", "acne", "mole", "hair", "nail", "itch"]
  },
  {
    name: "Diagnostics & Lab",
    department: "Diagnostics & Lab",
    icon: "lab",
    description: "Convenient sample collection and common diagnostic testing, coordinated with your clinician and explained in plain language.",
    fee: "Demo estimate: $35",
    badge: "By appointment",
    keywords: ["blood test", "lab", "testing", "results", "screening", "diagnostic"]
  },
  {
    name: "Women's Health",
    department: "Women's Health",
    icon: "wellness",
    description: "Respectful, confidential support for preventive care and health questions through different stages of life.",
    fee: "Demo estimate: $110",
    badge: "Personalized care",
    keywords: ["women", "wellness", "preventive", "reproductive", "screening"]
  },
  {
    name: "Physical Therapy",
    department: "Physical Therapy",
    icon: "movement",
    description: "One-on-one movement support to help you build strength, improve mobility, and work toward daily activities that matter.",
    fee: "Demo estimate: $95",
    badge: "One-on-one visits",
    keywords: ["pain", "mobility", "movement", "exercise", "rehabilitation", "recovery"]
  },
  {
    name: "Heart Health",
    department: "Cardiology",
    icon: "heart",
    description: "A thoughtful first conversation about heart health, symptoms, and preventive steps with a clinician who listens.",
    fee: "Demo estimate: $130",
    badge: "Specialist referral",
    keywords: ["heart", "blood pressure", "cardiology", "chest", "screening"]
  }
];

const doctors = [
  {
    id: "maya-bennett",
    name: "Maya Bennett",
    lastName: "Bennett",
    credentials: "MD, FACP",
    specialty: "General Medicine",
    years: 14,
    languages: "English, Spanish",
    initials: "MB",
    colors: ["#348d87", "#155d61"],
    departments: ["General Medicine", "Diagnostics & Lab", "Cardiology"],
    bio: "Dr. Bennett values unrushed conversations and helps patients turn health questions into practical next steps."
  },
  {
    id: "daniel-kim",
    name: "Daniel Kim",
    lastName: "Kim",
    credentials: "MD, FAAP",
    specialty: "Pediatrics",
    years: 12,
    languages: "English, Korean",
    initials: "DK",
    colors: ["#5a9bba", "#326b8f"],
    departments: ["Pediatrics"],
    bio: "Dr. Kim creates a warm, encouraging space for children and caregivers to ask questions and feel heard."
  },
  {
    id: "sofia-patel",
    name: "Sofia Patel",
    lastName: "Patel",
    credentials: "DDS",
    specialty: "Dental Care",
    years: 11,
    languages: "English, Gujarati",
    initials: "SP",
    colors: ["#ad81af", "#70547f"],
    departments: ["Dental Care"],
    bio: "Dr. Patel takes a gentle, step-by-step approach so patients know what to expect and can make informed choices."
  },
  {
    id: "amina-rahman",
    name: "Amina Rahman",
    lastName: "Rahman",
    credentials: "MD, FAAD",
    specialty: "Dermatology",
    years: 10,
    languages: "English, Urdu",
    initials: "AR",
    colors: ["#c98e75", "#8e5b4e"],
    departments: ["Dermatology"],
    bio: "Dr. Rahman listens closely to each concern and explains skin care options in a clear, supportive way."
  },
  {
    id: "elena-garcia",
    name: "Elena Garcia",
    lastName: "Garcia",
    credentials: "MD, FACOG",
    specialty: "Women's Health",
    years: 15,
    languages: "English, Spanish",
    initials: "EG",
    colors: ["#8f99c9", "#5b6392"],
    departments: ["Women's Health"],
    bio: "Dr. Garcia partners with patients through preventive care and sensitive conversations at every stage of life."
  },
  {
    id: "jordan-brooks",
    name: "Jordan Brooks",
    lastName: "Brooks",
    credentials: "DPT",
    specialty: "Physical Therapy",
    years: 9,
    languages: "English, ASL",
    initials: "JB",
    colors: ["#90a867", "#536c4e"],
    departments: ["Physical Therapy"],
    bio: "Jordan builds realistic movement plans around a patient’s goals, pace, and everyday routine."
  }
];

const faqs = [
  {
    question: "Do you accept walk-ins?",
    answer: "Walk-in availability can change during the day. In a real clinic, call ahead so the team can guide you to the right visit or help you find the next available appointment. For a life-threatening emergency, call 911."
  },
  {
    question: "Which insurance plans do you accept?",
    answer: "The names shown on this demo page are examples only. Coverage depends on your plan and the service you need. Contact the clinic with your member information before a visit so the team can help check your benefits."
  },
  {
    question: "What should I bring to my first appointment?",
    answer: "Bring a photo ID, your insurance card if you have one, a current medication and allergy list, and any questions you want to remember. Arriving a little early can leave time for check-in."
  },
  {
    question: "How do I prepare for a telehealth visit?",
    answer: "Use a private, quiet space and a device with a working camera, microphone, and reliable internet connection. Keep your medication list nearby. The booking experience on this page is a demo and does not start a real video visit."
  }
];

const reviews = [
  {
    initials: "JM",
    name: "Jordan M.",
    tag: "Sample patient story",
    quote: "I felt comfortable asking questions, and the next steps were explained in a way I could follow."
  },
  {
    initials: "AL",
    name: "Alex L.",
    tag: "Sample patient story",
    quote: "The visit felt calm and organized. I appreciated having time to talk through my concerns."
  },
  {
    initials: "RS",
    name: "Riley S.",
    tag: "Sample patient story",
    quote: "It was helpful to know what to expect before I arrived and what would happen after my appointment."
  }
];

const iconMarkup = {
  medical: '<svg viewBox="0 0 24 24"><path d="M6 3v5a4 4 0 0 0 8 0V3M4 3h4M12 3h4M10 12v2a6 6 0 0 0 12 0v-1"></path><circle cx="20" cy="11" r="2"></circle></svg>',
  child: '<svg viewBox="0 0 24 24"><circle cx="12" cy="7" r="3"></circle><path d="M6 21v-2a6 6 0 0 1 12 0v2M8 13l-2 2M16 13l2 2M9 8h.01M15 8h.01"></path></svg>',
  tooth: '<svg viewBox="0 0 24 24"><path d="M7 4c2.4 0 3.2 1 5 1s2.6-1 5-1c2.1 0 3.5 1.7 3.5 4.1 0 3.8-2.6 11.9-5 11.9-1.2 0-1.5-4.5-3.5-4.5S9.7 20 8.5 20C6.1 20 3.5 11.9 3.5 8.1 3.5 5.7 4.9 4 7 4Z"></path></svg>',
  skin: '<svg viewBox="0 0 24 24"><path d="M5 5c2.1-1.8 4.7-2.3 7-1.1 2.1-1.2 4.8-.8 7 1.1v14c-2.2 1.8-4.9 2.2-7 1-2.3 1.2-4.9.8-7-1z"></path><path d="M12 4v15M8 9h.01M16 13h.01M9 16h.01"></path></svg>',
  lab: '<svg viewBox="0 0 24 24"><path d="M9 3h6M10 3v6l-5.8 9.2A2 2 0 0 0 5.9 21h12.2a2 2 0 0 0 1.7-2.8L14 9V3"></path><path d="M8 15h8"></path></svg>',
  wellness: '<svg viewBox="0 0 24 24"><path d="M20.5 8.5c0 5.2-8.5 11-8.5 11s-8.5-5.8-8.5-11A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 8.5 2.5Z"></path><path d="M8 12h2l1.2-2.5 2.2 5L15 12h2"></path></svg>',
  movement: '<svg viewBox="0 0 24 24"><circle cx="14.5" cy="4.5" r="2"></circle><path d="m11 21 2-6-3-3 3-4 3 3 3 1M3 14l4-2 3 2 4 1M7 21l3-6"></path></svg>',
  heart: '<svg viewBox="0 0 24 24"><path d="M20.5 8.5c0 5.2-8.5 11-8.5 11s-8.5-5.8-8.5-11A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 8.5 2.5Z"></path><path d="M5 12h4l1.4-2.5 2.1 5L14 12h5"></path></svg>'
};

const departments = Array.from(new Set(services.map(function (service) { return service.department; })));
const serviceGrid = document.getElementById("services-grid");
const doctorGrid = document.getElementById("doctor-grid");
const reviewGrid = document.getElementById("review-grid");
const faqList = document.getElementById("faq-list");
const serviceSearch = document.getElementById("service-search");
const finderHint = document.getElementById("finder-hint");
const doctorFilter = document.getElementById("doctor-filter");
const bookingDialog = document.getElementById("booking-dialog");
const portalDialog = document.getElementById("portal-dialog");
const bookingForm = document.getElementById("booking-form");
const bookingConfirmation = document.getElementById("booking-confirmation");
const bookingActions = document.getElementById("booking-actions");
const bookingDepartment = document.getElementById("booking-department");
const bookingDoctor = document.getElementById("booking-doctor");
const bookingDate = document.getElementById("booking-date");
const bookingError = document.getElementById("booking-error");
const bookingNext = document.getElementById("booking-next");
const bookingBack = document.getElementById("booking-back");
const bookingSubmit = document.getElementById("booking-submit");
const slotGrid = document.getElementById("slot-grid");
const inquiryForm = document.getElementById("inquiry-form");
const inquiryStatus = document.getElementById("inquiry-status");
const bookingState = { step: 1, department: "", doctorId: "", visitType: "In-clinic visit", date: "", time: "", reference: "" };
let activeServiceCategory = "All";
let lastBookingFocus = null;
let lastPortalFocus = null;

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, function (character) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character];
  });
}

function renderServices(items) {
  if (!items.length) {
    serviceGrid.innerHTML = '<div class="empty-state"><strong>No exact match yet.</strong>Try a broader search or choose another department.</div>';
    return;
  }
  serviceGrid.innerHTML = items.map(function (service) {
    return '<article class="service-card">' +
      '<div class="service-card__top"><span class="service-icon" aria-hidden="true">' + iconMarkup[service.icon] + '</span><span class="service-badge">' + escapeHtml(service.badge) + '</span></div>' +
      '<h3>' + escapeHtml(service.name) + '</h3>' +
      '<p>' + escapeHtml(service.description) + '</p>' +
      '<div class="service-card__meta"><span class="service-price">' + escapeHtml(service.fee) + '</span><button type="button" class="service-card__link" data-book-service="' + escapeHtml(service.department) + '">Book this service</button></div>' +
      '</article>';
  }).join("");
}

function filterServices() {
  const query = serviceSearch.value.trim().toLowerCase();
  const items = services.filter(function (service) {
    const categoryMatch = activeServiceCategory === "All" || service.department === activeServiceCategory;
    const searchable = [service.name, service.description, service.department].concat(service.keywords).join(" ").toLowerCase();
    return categoryMatch && (!query || searchable.indexOf(query) !== -1);
  });
  renderServices(items);
  if (query || activeServiceCategory !== "All") {
    finderHint.textContent = items.length + (items.length === 1 ? " service matches" : " services match") + (query ? " your search." : " this department.");
  } else {
    finderHint.textContent = "Choose a department or search a concern to see where to begin.";
  }
}

function renderDoctors(items) {
  if (!items.length) {
    doctorGrid.innerHTML = '<div class="empty-state"><strong>No sample profiles in this specialty.</strong>Call our team to ask about the right appointment.</div>';
    return;
  }
  doctorGrid.innerHTML = items.map(function (doctor) {
    return '<article class="doctor-card">' +
      '<div class="doctor-card__top">' +
        '<div class="doctor-avatar" aria-hidden="true" style="--avatar-start:' + escapeHtml(doctor.colors[0]) + ';--avatar-end:' + escapeHtml(doctor.colors[1]) + '"><span>' + escapeHtml(doctor.initials) + '</span></div>' +
        '<div class="doctor-card__name"><h3>Dr. ' + escapeHtml(doctor.name) + '</h3><p>' + escapeHtml(doctor.credentials) + '</p></div>' +
      '</div>' +
      '<div class="doctor-card__body">' +
        '<span class="specialty-label">' + escapeHtml(doctor.specialty) + '</span>' +
        '<p class="doctor-bio">' + escapeHtml(doctor.bio) + '</p>' +
        '<div class="doctor-facts"><span class="doctor-fact">Experience<strong>' + escapeHtml(doctor.years) + ' years</strong></span><span class="doctor-fact">Languages<strong>' + escapeHtml(doctor.languages) + '</strong></span></div>' +
        '<button class="button button--outline doctor-book" type="button" data-book-doctor="' + escapeHtml(doctor.id) + '">Book with Dr. ' + escapeHtml(doctor.lastName) + '</button>' +
      '</div>' +
      '</article>';
  }).join("");
}

function renderReviews() {
  reviewGrid.innerHTML = reviews.map(function (review) {
    return '<article class="review-card">' +
      '<div class="review-stars" aria-label="Five out of five demo stars">★★★★★</div>' +
      '<blockquote>“' + escapeHtml(review.quote) + '”</blockquote>' +
      '<div class="review-card__author"><span class="review-initial" aria-hidden="true">' + escapeHtml(review.initials) + '</span><span><strong>' + escapeHtml(review.name) + '</strong><small>' + escapeHtml(review.tag) + '</small></span></div>' +
      '</article>';
  }).join("");
}

function renderFaqs() {
  faqList.innerHTML = faqs.map(function (item, index) {
    const panelId = "faq-answer-" + (index + 1);
    return '<article class="faq-item">' +
      '<h3><button class="faq-question" type="button" aria-expanded="false" aria-controls="' + panelId + '">' +
      '<span>' + escapeHtml(item.question) + '</span><span class="faq-chevron" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="m3 6 5 5 5-5"></path></svg></span>' +
      '</button></h3>' +
      '<div class="faq-answer" id="' + panelId + '" hidden>' + escapeHtml(item.answer) + '</div>' +
      '</article>';
  }).join("");
}

function setupDoctorFilter() {
  const specialties = Array.from(new Set(doctors.map(function (doctor) { return doctor.specialty; })));
  doctorFilter.innerHTML = '<option value="All">All specialties</option>' + specialties.map(function (specialty) {
    return '<option value="' + escapeHtml(specialty) + '">' + escapeHtml(specialty) + '</option>';
  }).join("");
  doctorFilter.addEventListener("change", function () {
    const selected = doctorFilter.value;
    renderDoctors(selected === "All" ? doctors : doctors.filter(function (doctor) { return doctor.specialty === selected; }));
  });
}

function localDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return year + "-" + month + "-" + day;
}

function tomorrowDate() {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return localDateString(date);
}

function formatDate(dateValue) {
  if (!dateValue) return "Not selected";
  const parts = dateValue.split("-").map(Number);
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  return new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }).format(date);
}

function populateDepartments() {
  bookingDepartment.innerHTML = departments.map(function (department) {
    return '<option value="' + escapeHtml(department) + '">' + escapeHtml(department) + '</option>';
  }).join("");
  bookingDepartment.value = bookingState.department || departments[0];
}

function populateDoctors() {
  const matching = doctors.filter(function (doctor) {
    return doctor.departments.indexOf(bookingDepartment.value) !== -1;
  });
  const options = ['<option value="">Any available specialist</option>'].concat(matching.map(function (doctor) {
    return '<option value="' + escapeHtml(doctor.id) + '">Dr. ' + escapeHtml(doctor.name) + ' · ' + escapeHtml(doctor.credentials) + '</option>';
  }));
  bookingDoctor.innerHTML = options.join("");
  if (bookingState.doctorId && matching.some(function (doctor) { return doctor.id === bookingState.doctorId; })) {
    bookingDoctor.value = bookingState.doctorId;
  } else {
    bookingDoctor.value = "";
    bookingState.doctorId = "";
  }
}

function renderSlots() {
  const slots = ["9:30 AM", "11:15 AM", "2:30 PM", "4:00 PM"];
  slotGrid.innerHTML = slots.map(function (time) {
    const selected = bookingState.time === time;
    return '<button type="button" class="slot-button' + (selected ? " is-selected" : "") + '" data-time="' + escapeHtml(time) + '" aria-pressed="' + String(selected) + '">' + escapeHtml(time) + '</button>';
  }).join("");
}

function setStep(step) {
  bookingState.step = step;
  document.querySelectorAll(".booking-step").forEach(function (section) {
    section.hidden = Number(section.dataset.step) !== step;
  });
  document.querySelectorAll("[data-progress-step]").forEach(function (item) {
    const itemStep = Number(item.dataset.progressStep);
    item.classList.toggle("is-current", itemStep === step);
    item.classList.toggle("is-done", itemStep < step);
  });
  bookingBack.hidden = step === 1;
  bookingNext.hidden = step === 3;
  bookingSubmit.hidden = step !== 3;
  bookingError.textContent = "";
}

function clearPatientFields() {
  document.getElementById("patient-name").value = "";
  document.getElementById("patient-phone").value = "";
  document.getElementById("patient-email").value = "";
  document.getElementById("patient-reason").value = "";
  document.getElementById("patient-insurance").value = "Not specified";
  document.getElementById("demo-consent").checked = false;
}

function openBooking(options) {
  const settings = options || {};
  lastBookingFocus = document.activeElement;
  bookingState.department = departments.indexOf(settings.department) !== -1 ? settings.department : departments[0];
  bookingState.doctorId = settings.doctorId || "";
  bookingState.visitType = "In-clinic visit";
  bookingState.date = tomorrowDate();
  bookingState.time = "";
  bookingState.reference = "";
  bookingForm.hidden = false;
  bookingActions.hidden = false;
  bookingConfirmation.hidden = true;
  clearPatientFields();
  populateDepartments();
  populateDoctors();
  bookingDate.min = localDateString(new Date());
  bookingDate.value = bookingState.date;
  renderSlots();
  document.querySelectorAll("[data-visit-type]").forEach(function (button) {
    const selected = button.dataset.visitType === bookingState.visitType;
    button.classList.toggle("is-selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  setStep(1);
  if (!bookingDialog.open) bookingDialog.showModal();
  window.setTimeout(function () { bookingDepartment.focus(); }, 20);
}

function currentDoctor() {
  return doctors.find(function (doctor) { return doctor.id === bookingDoctor.value; }) || null;
}

function validateStep() {
  if (bookingState.step === 1) {
    if (!bookingDepartment.value) {
      bookingError.textContent = "Choose a department to continue.";
      bookingDepartment.focus();
      return false;
    }
    return true;
  }
  if (bookingState.step === 2) {
    if (!bookingDate.value) {
      bookingError.textContent = "Choose a date for your demo appointment.";
      bookingDate.focus();
      return false;
    }
    if (!bookingState.time) {
      bookingError.textContent = "Choose one of the sample appointment times.";
      slotGrid.querySelector("button").focus();
      return false;
    }
    return true;
  }
  return true;
}

function confirmDemoBooking() {
  const nameInput = document.getElementById("patient-name");
  const phoneInput = document.getElementById("patient-phone");
  const emailInput = document.getElementById("patient-email");
  const consent = document.getElementById("demo-consent");
  if (!nameInput.value.trim()) {
    bookingError.textContent = "Enter your full name to complete the sample receipt.";
    nameInput.focus();
    return;
  }
  if (!phoneInput.value.trim() || !phoneInput.checkValidity()) {
    bookingError.textContent = "Enter a valid phone number for the sample receipt.";
    phoneInput.focus();
    return;
  }
  if (!emailInput.value.trim() || !emailInput.checkValidity()) {
    bookingError.textContent = "Enter a valid email address for the sample receipt.";
    emailInput.focus();
    return;
  }
  if (!consent.checked) {
    bookingError.textContent = "Please confirm you understand this is a demo.";
    consent.focus();
    return;
  }

  const digits = String(Math.floor(100000 + Math.random() * 900000));
  bookingState.reference = "CW-" + localDateString(new Date()).replace(/-/g, "") + "-" + digits;
  document.getElementById("receipt-reference").textContent = bookingState.reference;
  const doctor = currentDoctor();
  const details = [
    ["Patient", nameInput.value.trim()],
    ["Department", bookingDepartment.value],
    ["Care team", doctor ? "Dr. " + doctor.name : "Any available specialist"],
    ["Date", formatDate(bookingDate.value)],
    ["Time", bookingState.time],
    ["Visit type", bookingState.visitType],
    ["Insurance", document.getElementById("patient-insurance").value]
  ];
  document.getElementById("receipt-details").innerHTML = details.map(function (item) {
    return '<div class="receipt-detail"><small>' + escapeHtml(item[0]) + '</small><strong>' + escapeHtml(item[1]) + '</strong></div>';
  }).join("");

  bookingForm.hidden = true;
  bookingActions.hidden = true;
  bookingConfirmation.hidden = false;
  bookingError.textContent = "";
  document.getElementById("confirmation-title").focus();
}

function closeBooking() {
  if (bookingDialog.open) bookingDialog.close();
  if (lastBookingFocus && typeof lastBookingFocus.focus === "function") lastBookingFocus.focus();
}

function closePortal() {
  if (portalDialog.open) portalDialog.close();
  if (lastPortalFocus && typeof lastPortalFocus.focus === "function") lastPortalFocus.focus();
}

function timeToDate(dateValue, timeValue) {
  const match = timeValue.match(/^(\d{1,2}):(\d{2})\s(AM|PM)$/);
  if (!match) return new Date(dateValue + "T09:30:00");
  let hour = Number(match[1]);
  if (match[3] === "PM" && hour !== 12) hour += 12;
  if (match[3] === "AM" && hour === 12) hour = 0;
  return new Date(dateValue + "T" + String(hour).padStart(2, "0") + ":" + match[2] + ":00");
}

function addToCalendar() {
  const start = timeToDate(bookingDate.value, bookingState.time);
  const end = new Date(start.getTime() + 30 * 60 * 1000);
  function utc(date) { return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); }
  const doctor = currentDoctor();
  const provider = doctor ? "Dr. " + doctor.name : "CareWell care team";
  const location = bookingState.visitType === "In-clinic visit" ? "CareWell Medical & Wellness Center, 120 Wellness Blvd, Suite 200" : "Telehealth video consult";
  const event = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//CareWell Demo//Appointment//EN",
    "BEGIN:VEVENT",
    "UID:" + bookingState.reference + "@carewell-demo",
    "DTSTAMP:" + utc(new Date()),
    "DTSTART:" + utc(start),
    "DTEND:" + utc(end),
    "SUMMARY:CareWell visit - " + bookingDepartment.value,
    "DESCRIPTION:Sample appointment with " + provider + ". Reference " + bookingState.reference + ". This is a demo only.",
    "LOCATION:" + location,
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");
  const blob = new Blob([event], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "carewell-demo-appointment.ics";
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  document.getElementById("calendar-status").textContent = "A sample calendar file was downloaded.";
}

function initialize() {
  renderServices(services);
  renderDoctors(doctors);
  renderReviews();
  renderFaqs();
  setupDoctorFilter();
  faqList.addEventListener("click", function (event) {
    const button = event.target.closest(".faq-question");
    if (!button) return;
    const shouldOpen = button.getAttribute("aria-expanded") !== "true";
    faqList.querySelectorAll(".faq-question").forEach(function (question) {
      const open = question === button && shouldOpen;
      question.setAttribute("aria-expanded", String(open));
      document.getElementById(question.getAttribute("aria-controls")).hidden = !open;
    });
  });
  populateDepartments();
  populateDoctors();
  bookingDate.min = localDateString(new Date());
  bookingDate.value = tomorrowDate();
  renderSlots();

  document.getElementById("service-filters").addEventListener("click", function (event) {
    const button = event.target.closest("[data-category]");
    if (!button) return;
    activeServiceCategory = button.dataset.category;
    document.querySelectorAll("#service-filters .filter-chip").forEach(function (chip) {
      const active = chip === button;
      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-pressed", String(active));
    });
    filterServices();
  });
  serviceSearch.addEventListener("input", filterServices);
  document.addEventListener("keydown", function (event) {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      serviceSearch.focus();
      document.getElementById("services").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  const navToggle = document.getElementById("nav-toggle");
  const mainNav = document.getElementById("main-nav");
  navToggle.addEventListener("click", function () {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    navToggle.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
    mainNav.classList.toggle("is-open", !expanded);
  });
  mainNav.addEventListener("click", function (event) {
    if (event.target.closest("a")) {
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open navigation");
      mainNav.classList.remove("is-open");
    }
  });

  document.addEventListener("click", function (event) {
    const bookingTrigger = event.target.closest("[data-open-booking]");
    if (bookingTrigger) {
      openBooking();
      return;
    }
    const serviceTrigger = event.target.closest("[data-book-service]");
    if (serviceTrigger) {
      openBooking({ department: serviceTrigger.dataset.bookService });
      return;
    }
    const doctorTrigger = event.target.closest("[data-book-doctor]");
    if (doctorTrigger) {
      const doctor = doctors.find(function (item) { return item.id === doctorTrigger.dataset.bookDoctor; });
      if (doctor) openBooking({ department: doctor.departments[0], doctorId: doctor.id });
      return;
    }
    if (event.target.closest("[data-close-booking]")) closeBooking();
    if (event.target.closest(".portal-trigger")) {
      lastPortalFocus = document.activeElement;
      portalDialog.showModal();
      window.setTimeout(function () { portalDialog.querySelector(".dialog-close").focus(); }, 20);
    }
    if (event.target.closest("[data-close-portal]")) closePortal();
  });

  bookingDepartment.addEventListener("change", function () {
    bookingState.department = bookingDepartment.value;
    bookingState.doctorId = "";
    populateDoctors();
  });
  bookingDoctor.addEventListener("change", function () { bookingState.doctorId = bookingDoctor.value; });
  bookingDate.addEventListener("change", function () {
    bookingState.date = bookingDate.value;
    bookingState.time = "";
    renderSlots();
  });
  document.querySelectorAll("[data-visit-type]").forEach(function (button) {
    button.addEventListener("click", function () {
      bookingState.visitType = button.dataset.visitType;
      document.querySelectorAll("[data-visit-type]").forEach(function (option) {
        const selected = option === button;
        option.classList.toggle("is-selected", selected);
        option.setAttribute("aria-pressed", String(selected));
      });
    });
  });
  slotGrid.addEventListener("click", function (event) {
    const button = event.target.closest("[data-time]");
    if (!button) return;
    bookingState.time = button.dataset.time;
    renderSlots();
    slotGrid.querySelector('[data-time="' + CSS.escape(bookingState.time) + '"]').focus();
  });
  bookingNext.addEventListener("click", function () {
    if (!validateStep()) return;
    setStep(Math.min(3, bookingState.step + 1));
    const firstField = document.querySelector('.booking-step:not([hidden]) select, .booking-step:not([hidden]) input');
    if (firstField) firstField.focus();
  });
  bookingBack.addEventListener("click", function () {
    setStep(Math.max(1, bookingState.step - 1));
    const firstField = document.querySelector('.booking-step:not([hidden]) select, .booking-step:not([hidden]) input');
    if (firstField) firstField.focus();
  });
  bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();
    confirmDemoBooking();
  });
  bookingDialog.addEventListener("click", function (event) {
    if (event.target === bookingDialog) closeBooking();
  });
  portalDialog.addEventListener("click", function (event) {
    if (event.target === portalDialog) closePortal();
  });
  document.getElementById("calendar-button").addEventListener("click", addToCalendar);
  document.getElementById("book-another").addEventListener("click", function () { openBooking(); });

  inquiryForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = inquiryForm.elements.name.value.trim();
    inquiryStatus.textContent = "Thanks" + (name ? ", " + name : "") + " — your sample inquiry is ready. Nothing was sent or saved.";
    inquiryForm.reset();
  });
}

initialize();
