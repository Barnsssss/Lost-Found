const form = document.getElementById('registerForm');
const toggle = document.getElementById("roleToggle");
const buttons = toggle.querySelectorAll("button");
const studentNumber = document.getElementById("studentNumberField");
const strand = document.getElementById("strandField");
const errorMsg = document.getElementById("errorMsg");
const mobileInput = document.getElementById("mobile");

let currentRole = "student";

// ROLE SWITCH
function setRole(role) {
  currentRole = role;
  buttons.forEach(b => b.classList.remove("active"));

  if (role === "admin") {
    toggle.classList.add("admin");
    buttons[1].classList.add("active");
    studentNumber.classList.add("hidden");
    strand.classList.add("hidden");
  } else {
    toggle.classList.remove("admin");
    buttons[0].classList.add("active");
    studentNumber.classList.remove("hidden");
    strand.classList.remove("hidden");
  }

  clearFields();
  errorMsg.textContent = "";
}

buttons.forEach(btn =>
  btn.addEventListener("click", () => setRole(btn.dataset.role))
);

// CLEAR FIELDS
function clearFields() {
  form.querySelectorAll("input").forEach(input => {
    input.value = "";
    if (input.classList.contains("pw")) input.type = "password";
  });
}

// PASSWORD SHOW/HIDE
document.querySelectorAll(".pw-toggle").forEach(btn => {
  btn.addEventListener("click", () => {
    const input = btn.parentElement.querySelector(".pw");
    const isHidden = input.type === "password";

    input.type = isHidden ? "text" : "password";
    btn.textContent = isHidden ? "Hide" : "Show";
    btn.setAttribute("aria-pressed", String(isHidden));
  });
});

// MOBILE NUMBER ONLY
mobileInput.addEventListener("input", () => {
  mobileInput.value = mobileInput.value.replace(/\D/g, ''); // remove non-digits
});

// FORM SUBMISSION
form.addEventListener("submit", function(e) {
  e.preventDefault(); // prevent default form submission

  const fullname = document.getElementById("fullname").value.trim();
  const username = document.getElementById("username").value.trim();
  const mobile = document.getElementById("mobile").value.trim();
  const password = document.getElementById("password").value;
  const confirm = document.getElementById("confirmPassword").value;
  const studentNo = document.getElementById("studentNo").value.trim();
  const strandVal = document.getElementById("strand").value.trim();

  // VALIDATION
  if (!fullname || !username || !mobile || !password || !confirm) {
    return showError("Please fill in all required fields.");
  }
  if (password !== confirm) {
    return showError("Passwords do not match.");
  }
  if (currentRole === "student" && (!studentNo || !strandVal)) {
    return showError("Student number and strand are required.");
  }

  // SEND VIA AJAX
  const formData = new FormData();
  formData.append('form_type', 'register');
  formData.append('fullname', fullname);
  formData.append('username', username);
  formData.append('mobile', mobile);
  formData.append('password', password);
  formData.append('role', currentRole);
  formData.append('studentNo', studentNo);
  formData.append('strand', strandVal);

  fetch('send.php', {
    method: 'POST',
    body: formData
  })
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      errorMsg.style.color = 'green';
      errorMsg.textContent = data.message;
      clearFields();
    } else {
      showError(data.message);
    }
  })
  .catch(() => showError('Error connecting to server'));
});

function showError(msg) {
  errorMsg.style.color = "#e53935";
  errorMsg.textContent = msg;
}

// INITIAL ROLE
setRole("student");
