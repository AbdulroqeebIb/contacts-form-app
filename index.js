// // const product = {
// //   color: "yellow",
// //   price: 999,
// //   size: ["small", "medium", "large"],
// //   description: "This is the best price for this product",
// // };

// // console.log(product.color);

// // console.log(product[`description`]);

// // product.price = 89;

// // console.log(product.price);

// // console.log("button");

// // color = blue;

// // () => {};
// const contactForm = document.querySelector("form");
// const firstName = document.querySelector(".form-name");
// const formInput = document.querySelector(".form-input");
// const formFirstname = document.querySelector(".form-first-last-name");
// const formLabel = document.querySelector("label");
// console.log(formLabel);
// // console.log(contactForm);
// // console.log(formInput);
// // console.log(firstName);
// // console.log(formName);

// console.log(formFirstname);
// //Prevent the default behavior of the form(page refresh)
// contactForm.addEventListener("submit", (event) => {
//   event.preventDefault();

//   const FirstName = event.target[0].value;
//   const LastName = contactForm[1].value;
//   const Email = contactForm[2].value;

//   console.log(event);

//   const formError = document.createElement("p");
//   // console.log(formError);
//   formError.innerHTML = "This filed is required";
//   formError.classList.add("error");
//   contactForm.appendChild(formError);
// });

// console.log(firstName, email);
// if (email.length === 0) {
//   const formError = document.createElement("p");
//   formError.innerHTML = "This field is required";
//   formError.classList.add("error");
//   contactForm.insertBefore(firstName, contactForm[2]);
// }
// // if (firstName.trim().lenght === 0) {
// //   const formError = document.createElement("p");
// //   formError.innerHTML = "This field is required";
// //   formError.classList.add("error");
// //   contactForm.insertBefore(firstName, contactForm[0]);
// // }
// // console.log(FirstName);

// index.js

// 1. SELECTORS

// index.js

// 1. SELECTORS
const contactForm = document.querySelector("form");
let isValid = true;

// --- Helper Functions ---

// Function to find the error container and dynamically create it if necessary
function getErrorContainer(inputElement) {
  // 1. Find the direct container based on your classes (.form-name or .accept-term)
  const parentGroup =
    inputElement.closest(".form-name") || inputElement.closest(".accept-term");

  // 2. Look for an existing error message element within that container
  let errorElement = parentGroup
    ? parentGroup.querySelector(".error-message")
    : null;

  // 3. If it doesn't exist, create it dynamically
  if (!errorElement) {
    errorElement = document.createElement("p");
    errorElement.classList.add("error-message");

    // --- THIS IS THE CRITICAL CHANGE FOR THE CHECKBOX ---
    if (parentGroup && parentGroup.classList.contains("accept-term")) {
      // For the consent checkbox, insert the error message BEFORE the input
      // This forces the error message to display above the checkbox/label combo.
      parentGroup.insertBefore(errorElement, inputElement);
    } else if (parentGroup) {
      // For other fields, insert at the end of the container (standard behavior)
      parentGroup.appendChild(errorElement);
    } else {
      // Fallback: append after the input if a container wasn't explicitly found
      inputElement.parentNode.insertBefore(
        errorElement,
        inputElement.nextSibling
      );
    }
  }
  return errorElement;
}

// Function for basic email validation (RegEx)
function isValidEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

// Function to clear all visible errors
function clearAllErrors() {
  // Target all containers that get the 'error' class
  document
    .querySelectorAll(
      ".form-name.error, .accept-term.error, .form-query-name.error"
    )
    .forEach((group) => {
      group.classList.remove("error");
    });
  // Clear all error messages
  document.querySelectorAll(".error-message").forEach((error) => {
    error.textContent = "";
  });
  // Optional: Hide success alert (if you add a success message element with this ID)
  const successAlert = document.getElementById("success-alert");
  if (successAlert) {
    successAlert.style.opacity = 0;
  }
}

// --- Main Validation Logic ---

function validateForm() {
  isValid = true;
  clearAllErrors(); // Always start a new submission attempt cleanly.

  // A. SELECT ALL INPUTS by their corrected IDs
  // The code assumes the following IDs are now correctly set in your HTML:
  const firstNameInput = document.getElementById("firstName"); // Corrected ID
  const lastNameInput = document.getElementById("lastName"); // Corrected ID
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message"); // Corrected ID

  // Query Type Radio Buttons
  const queryType1 = document.getElementById("query-type-1");
  const queryType2 = document.getElementById("query-type-2");

  // Consent Checkbox
  const consentCheckbox = document.getElementById("accept-term");

  // B. Reusable check for required fields (using .form-name as the error container)
  const checkRequired = (input, message = "This field is required") => {
    if (!input) return;

    const parentGroup = input.closest(".form-name");
    const errorContainer = getErrorContainer(input);

    if (input.value.trim() === "") {
      errorContainer.textContent = message;
      if (parentGroup) parentGroup.classList.add("error");
      isValid = false;
    } else {
      errorContainer.textContent = "";
      if (parentGroup) parentGroup.classList.remove("error");
    }
  };

  // 1. TEXT FIELD CHECKS
  checkRequired(firstNameInput);
  checkRequired(lastNameInput);
  checkRequired(messageInput);

  // 2. EMAIL VALIDATION (Required + Format)
  if (emailInput && emailInput.value.trim() === "") {
    checkRequired(emailInput); // Reusing the required check
  } else if (emailInput && !isValidEmail(emailInput.value)) {
    const errorContainer = getErrorContainer(emailInput);
    errorContainer.textContent = "Please enter a valid email address";
    emailInput.closest(".form-name").classList.add("error");
    isValid = false;
  }

  // 3. RADIO BUTTON (Query Type) VALIDATION
  if (queryType1 && queryType2) {
    // Query Type uses the combined class 'form-query-name' for the overall container
    const queryGroup = queryType1.closest(".form-query-name");

    if (!queryType1.checked && !queryType2.checked) {
      // Attach error message
      const errorContainer = getErrorContainer(queryType1);
      errorContainer.textContent = "Please select a query type";
      if (queryGroup) queryGroup.classList.add("error");
      isValid = false;
    } else {
      if (queryGroup) queryGroup.classList.remove("error");
    }
  }

  // 4. CHECKBOX (Consent) VALIDATION
  if (consentCheckbox) {
    // Consent uses the 'accept-term' container class
    const consentGroup = consentCheckbox.closest(".accept-term");
    if (!consentCheckbox.checked) {
      const errorContainer = getErrorContainer(consentCheckbox);
      errorContainer.textContent =
        "To submit this form, please consent to being contacted";
      if (consentGroup) consentGroup.classList.add("error");
      isValid = false;
    } else {
      if (consentGroup) consentGroup.classList.remove("error");
    }
  }

  // G. FINAL SUBMISSION (Display success/failure)
  if (isValid) {
    // In a real application, you would send data here (e.g., using fetch API)

    // Example Success Display:
    const successAlert = document.getElementById("success-alert");
    if (successAlert) {
      successAlert.style.opacity = 1;
      setTimeout(() => {
        successAlert.style.opacity = 0;
      }, 5000);
    }
    contactForm.reset(); // Clear all inputs on success
  }
}

// --- Event Listener (The Controller) ---

contactForm.addEventListener("submit", (event) => {
  event.preventDefault(); // Stop page reload
  validateForm(); // Run all validation checks
});
