document.addEventListener("DOMContentLoaded", () => {

  // ===== LOGIN CHECK =====
  const loggedIn = localStorage.getItem("loggedIn") === "true";
  if (!loggedIn) {
    window.location.replace("../login.html");
  }

  // MENU
  const menuBtn = document.getElementById("menuButton");
  const sideMenu = document.getElementById("sideMenu");
  const closeBtn = document.getElementById("closeMenu");

  menuBtn.onclick = () => sideMenu.classList.add("open");
  closeBtn.onclick = () => sideMenu.classList.remove("open");

  // FORM
  const lostBtn = document.getElementById("lostBtn");
  const lostForm = document.getElementById("lostForm");
  const buildingGroup = document.getElementById("buildingGroup");
  const radios = document.querySelectorAll('input[name="lostStatus"]');

  lostBtn.onclick = () => {
    lostForm.classList.toggle("show");
    buildingGroup.classList.add("hidden");
  };

  radios.forEach(r => {
    r.onchange = () => {
      if (r.value === "lost") {
        buildingGroup.classList.remove("hidden");
      } else {
        buildingGroup.classList.add("hidden");
      }
    };
  });

  // ===== PREVENT BACK BUTTON FROM ACCESSING AFTER LOGOUT =====
  history.pushState(null, null, location.href);
  window.onpopstate = function () {
    history.go(1);
  };
});

// ===== LOGOUT FUNCTION =====
function logout() {
  localStorage.clear();
  window.location.replace("../login.html");
}

  window.addEventListener('pageshow', function(event) {
    if (event.persisted || (window.performance && window.performance.getEntriesByType("navigation")[0].type === "back_forward")) {
      // Redirect to login page if user navigates back
      window.location.replace('../login.html');
    }
  });

document.getElementById("lostFormAjax").addEventListener("submit", function(e) {
    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form);
    const formSection = document.getElementById("lostForm");
    const message = document.getElementById("formMessage");

    fetch("submit_lost.php", {
        method: "POST",
        body: formData
    })
    .then(response => response.text())
    .then(data => {
        message.innerText = data;

        // clear inputs
        form.reset();

        // ⏳ let user see success message, then close form smoothly
        setTimeout(() => {
            formSection.classList.remove("show");
        }, 1500);
    })
    .catch(error => {
        message.innerText = "Error submitting form.";
        console.error(error);
    });
});

const input = document.getElementById('lostContact');
const errorMsg = document.getElementById('errorMsg');
const form = document.getElementById('lostFormAjax');

input.addEventListener('input', () => {
  // count digits
  const digits = input.value.replace(/\D/g, '');
  if(digits.length > 11){
    let count = 0;
    input.value = input.value.replace(/\d/g, function(d){
      count++;
      return count <= 11 ? d : '';
    });
  }
  
  // clear error while typing
  errorMsg.style.display = 'none';
});

form.addEventListener('submit', (e) => {
  const value = input.value.trim();
  const numberPattern = /^\d{11}$/;
  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  if(!numberPattern.test(value) && !emailPattern.test(value)){
    e.preventDefault();
    errorMsg.textContent = "Enter either an 11-digit number or a valid email";
    errorMsg.style.display = 'block';
  }
});