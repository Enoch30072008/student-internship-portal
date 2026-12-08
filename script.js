// Get saved applications
var apps = JSON.parse(localStorage.getItem("apps") || "[]");

// Save applications
function saveApplications() {
  localStorage.setItem("apps", JSON.stringify(apps));
}

// Show applications on My Applications page
function showApplications() {
  var box = document.getElementById("myApplication");

  if (box == null) {
    return;
  }
  
  box.innerHTML = "";

  apps.forEach(function (application, index) {
    var card = document.createElement("article");
    card.className = "card";

    card.innerHTML = `
      <h3>${application.title}</h3>
      <p class="company">${application.company}</p>
      <p class="stipend">${application.stipend}</p>
      <button>Remove</button>
    `;

    var removeButton = card.querySelector("button");

    removeButton.addEventListener("click", function () {
      if (confirm("Are you sure you want to remove?")) {
        apps.splice(index, 1);
        saveApplications();
        showApplications();
      }
    });

    box.appendChild(card);
  });
}

// Apply for an internship
var applyButtons = document.querySelectorAll(".apply-btn");

applyButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    var card = button.closest(".card");
    var title = card.querySelector("h3").textContent;
    var company = card.querySelector(".company").textContent;
    var stipend = card.querySelector(".stipend").textContent;
    var alreadyApplied = false;

    apps.forEach(function (application) {
      if (application.title == title) {
        alreadyApplied = true;
      }
    });

    if (alreadyApplied == false) {
      apps.push({
        title: title,
        company: company,
        stipend: stipend
      });

      saveApplications();
    }

    button.textContent = "Applied";
    button.disabled = true;
  });
});

// Save and unsave an internship
var saveButtons = document.querySelectorAll(".save-btn");

saveButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    if (button.textContent == "Save \u2606") {
      button.textContent = "Saved \u2605";
    } else {
      button.textContent = "Save \u2606";
    }
  });
});

// Check which internships are already applied
var cards = document.querySelectorAll(".card");

cards.forEach(function (card) {
  var button = card.querySelector(".apply-btn");

  if (button != null) {
    var title = card.querySelector("h3").textContent;

    apps.forEach(function (application) {
      if (application.title == title) {
        button.textContent = "Applied";
        button.disabled = true;
      }
    });
  }
});

// Search and filter internships
function filterInternships() {
  var searchText = document.getElementById("search").value.toLowerCase();
  var selectedCategory = document.getElementById("category").value;
  var selectedType = document.getElementById("type").value;
  var cards = document.querySelectorAll(".apply-btn");

  cards.forEach(function (button) {
    var card = button.closest(".card");
    var title = card.querySelector("h3").textContent.toLowerCase();
    var companyDetails = card.querySelector(".company").textContent.split(" · ");
    var company = companyDetails[0].toLowerCase();
    var category = companyDetails[1];
    var type = companyDetails[2];

    var searchMatch = title.includes(searchText) || company.includes(searchText);
    var categoryMatch = selectedCategory == "" || category == selectedCategory;
    var typeMatch = selectedType == "" || type == selectedType;

    if (searchMatch && categoryMatch && typeMatch) {
      card.style.display = "";
    } else {
      card.style.display = "none";
    }
  });
}

// Filter event listeners
var search = document.getElementById("search");
var category = document.getElementById("category");
var type = document.getElementById("type");

if (search != null) {
  search.addEventListener("input", filterInternships);
}

if (category != null) {
  category.addEventListener("change", filterInternships);
}

if (type != null) {
  type.addEventListener("change", filterInternships);
}

// Profile and employer forms
var form = document.querySelector("form");

if (form != null) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (location.href.includes("employer")) {
      alert("Internship published successfully!");
    } else {
      alert("Profile saved successfully!");
    }

    form.reset();
  });
}

// Display saved applications
showApplications();
