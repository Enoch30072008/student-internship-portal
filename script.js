var apps = JSON.parse(localStorage.apps || "[]");

// 1. SAVE FUNCTION
function save() {
  localStorage.apps = JSON.stringify(apps);
}

// 2. SHOW APPLICATIONS
function show() {
  var box = document.getElementById("myApplications");

  if (!box) return;

  box.innerHTML = "";

  apps.forEach(function (application, index) {
    box.innerHTML += `
      <article class="card">
        <h3>${application.title}</h3>
        <p class="company">${application.company}</p>
        <p class="stipend">${application.stipend}</p> 

        <button data-action="remove" data-i="${index}">
          Remove
        </button>
      </article>
    `; //template literal
  });
}

// 3. CONFIRM FUNCTION
function askConfirm(message, callback) {
  if (confirm(message)) {
    callback();
  }
}

// 4. CLICK EVENTS (APPLY, SAVE, REMOVE)
document.onclick = function (e) {
  var button = e.target;
  var action = button.dataset.action;

  // APPLY BUTTON
  if (action == "apply") {
    var card = button.closest(".card");

    var title = card.querySelector("h3").textContent;
    var company = card.querySelector(".company").textContent;
    var stipend = card.querySelector(".stipend").textContent;

    apps.push({
      title: title,
      company: company,
      stipend: stipend,
    });

    save();

    button.textContent = "Applied";
    button.disabled = true;
  }

// SAVE BUTTON
if (action === "save") {
    button.textContent = button.textContent === "Save ☆" ? "Saved ★" : "Save ☆";
}

  // REMOVE BUTTON
  if (action == "remove") {
    var index = button.dataset.i;

    askConfirm("Are you sure you want to remove?", function () {
      apps.splice(index, 1);
      save();
      show();
    });
  }
};

// 5. DISPLAY SAVED APPLICATIONS
show();

// 6. CHECK ALREADY APPLIED
document.querySelectorAll("[data-action='apply']").forEach(function (button) {
  var card = button.closest(".card");
  var title = card.querySelector("h3").textContent;

  apps.forEach(function (application) {
    if (application.title == title) {
      button.textContent = "Applied";
      button.disabled = true;
    }
  });
});

// 7. FILTER FUNCTION
function filter() {
  var text = document.getElementById("search").value.toLowerCase();
  var category = document.getElementById("category").value;
  var type = document.getElementById("type").value;

  document.querySelectorAll(".card[data-category]").forEach(function (card) {
    var title = card.querySelector("h3").textContent.toLowerCase();
    var company = card.querySelector(".company").textContent.toLowerCase();

    var textOk = title.includes(text) || company.includes(text);
    var categoryOk = !category || card.dataset.category == category;
    var typeOk = !type || card.dataset.type == type;

    if (textOk && categoryOk && typeOk) {
      card.style.display = "";
    } else {
      card.style.display = "none";
    }
  });
}

// 8. FILTER EVENT LISTENERS
var search = document.getElementById("search");
var category = document.getElementById("category");
var type = document.getElementById("type");

if (search) {
    search.addEventListener("input", filter);
}

if (category) {
    category.addEventListener("change", filter);
}

if (type) {
    type.addEventListener("change", filter);
}

// 9. PROFILE FORM SUBMIT
var form = document.querySelector("form");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (location.href.includes("employer")) {
      alert("Internship published successfully!");
    } else {
      alert("Profile saved successfully!");
    }

    form.reset();
  });
}
