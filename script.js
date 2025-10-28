// Select form and inputs
const form = document.querySelector(".contact-form");
const nameInput = document.getElementById("Name");
const emailInput = document.querySelector('input[placeholder="abc@gmail.com"]');
const messageInput = document.querySelector(".message");

// Function to show error messages dynamically
function showError(input, message) {
  // Remove old error message (if any)
  let error = input.parentElement.querySelector(".error-text");
  if (error) error.remove();

  // Create <span> element for error text
  const errorMsg = document.createElement("span");
  errorMsg.className = "error-text";
  errorMsg.textContent = message;

  // CSS directly from JS (for inline control)
  errorMsg.style.color = "#2e2525ff";
  errorMsg.style.fontSize = "14px";
  errorMsg.style.display = "block";
  errorMsg.style.marginTop = "5px";

  input.insertAdjacentElement("afterend", errorMsg);
  input.style.border = "2px solid #342b2bff";
}

// Function to clear error messages
function clearError(input) {
  let error = input.parentElement.querySelector(".error-text");
  if (error) error.remove();
  input.style.border = "1px solid transparent";
}

// Email regex validation
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Submit event listener
form.addEventListener("submit", function (e) {
  e.preventDefault(); // Stop default reload

  // Clear old errors before validating
  [nameInput, emailInput, messageInput].forEach(clearError);

  // Get trimmed values
  const nameValue = nameInput.value.trim();
  const emailValue = emailInput.value.trim();
  const messageValue = messageInput.value.trim();

  let valid = true;

  // Validate each field
  if (!nameValue) {
    showError(nameInput, "⚠️ Please enter your name");
    valid = false;
  }

  if (!emailValue) {
    showError(emailInput, "⚠️ Please enter your email");
    valid = false;
  } else if (!emailRegex.test(emailValue)) {
    showError(emailInput, "❌ Invalid email format (e.g. name@example.com)");
    valid = false;
  }

  if (!messageValue) {
    showError(messageInput, "⚠️ Please enter your message");
    valid = false;
  }

  // If all inputs are valid
  if (valid) {
    // Remove all old error messages
    document.querySelectorAll(".error-text").forEach((el) => el.remove());
    [nameInput, emailInput, messageInput].forEach(
      (input) => (input.style.border = "1px solid transparent")
    );

    // Show success message
    const successMsg = document.createElement("p");
    successMsg.textContent = "✅ Message sent successfully!";
    successMsg.style.color = "lightgreen";
    successMsg.style.fontSize = "16px";
    successMsg.style.textAlign = "center";
    successMsg.style.marginTop = "15px";
    form.appendChild(successMsg);

    // Reset fields
    form.reset();

    // Remove success message automatically after 3 seconds
    setTimeout(() => {
      successMsg.remove();
    }, 3000);
  }
});
