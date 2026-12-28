// const contactForm = document.getElementById("contactForm");

// // Create status message element.
// const formStatus = document.createElement("p");
// formStatus.setAttribute("role", "status");
// formStatus.textContent = "";
// // formStatus.hidden = true;

// // const legend = contactForm.querySelector("legend");

// // legend.insertAdjacentElement("afterend", formStatus);

// const sendMessage = document.getElementById("sendMessage");

// sendMessage.insertAdjacentElement("afterend", formStatus);

// contactForm.addEventListener("submit", async function (event) {
//   event.preventDefault();

//   const name = document.getElementById("name").value.trim();
//   const email = document.getElementById("email").value.trim();
//   const message = document.getElementById("message").value.trim();

//   //   if (!name && !email && !message) {
//   //     formStatus.textContent =
//   //       "Something went wrong. Please send an email directly to example@example.com.";

//   //     return;
//   //   }

//   try {
//     const response = await fetch(contactForm.action, {
//       method: "POST",
//       body: new FormData(contactForm),
//       headers: {
//         Accept: "application/json",
//       },
//     });

//     if (response.ok) {
//       formStatus.textContent = "Your message has been sent successfully.";
//       contactForm.reset();
//     } else {
//       formStatus.textContent =
//         "Something went wrong. Please send an email directly to example@example.com.";
//     }
//   } catch (error) {
//     formStatus.textContent =
//       "Something went wrong. Please send an email directly to example@example.com.";
//   }
// });

const contactForm = document.getElementById("contactForm");

// const name = document.getElementById("name");
const nameInput = document.getElementById("name");
const email = document.getElementById("email");
const message = document.getElementById("message");

const sendMessage = document.getElementById("sendMessage");

// Create status message.
const formStatus = document.createElement("span");
// formStatus.setAttribute("role", "status");
formStatus.setAttribute("tabindex", "-1");

const legend = contactForm.querySelector("legend");
legend.insertAdjacentElement("afterend", formStatus);

// Create error message elements.
const nameError = document.createElement("span");
const emailError = document.createElement("span");
const messageError = document.createElement("span");

nameError.id = "name-error";
emailError.id = "email-error";
messageError.id = "message-error";

// Insert error messages after their respective fields.
nameInput.insertAdjacentElement("afterend", nameError);
email.insertAdjacentElement("afterend", emailError);
message.insertAdjacentElement("afterend", messageError);

// Associate error messages with their fields.
nameInput.setAttribute("aria-describedby", "name-error");
email.setAttribute("aria-describedby", "email-error");
message.setAttribute("aria-describedby", "message-error");

function showError() {
  if (!nameInput.validity.valid) {
    nameError.textContent = nameInput.validationMessage;
    nameInput.setAttribute("aria-invalid", "true");
    nameInput.style.backgroundColor = "#ffbbbb";
    nameInput.style.borderColor = "#ffbbbb";
  } else {
    nameError.textContent = "";
    nameInput.removeAttribute("aria-invalid");
    nameInput.style.backgroundColor = "";
    nameInput.style.borderColor = "";
  }

  if (!email.validity.valid) {
    emailError.textContent = email.validationMessage;
    email.setAttribute("aria-invalid", "true");
    email.style.backgroundColor = "#ffbbbb";
    email.style.borderColor = "#ffbbbb";
  } else {
    emailError.textContent = "";
    email.removeAttribute("aria-invalid");
    email.style.backgroundColor = "";
    email.style.borderColor = "";
  }

  if (!message.validity.valid) {
    messageError.textContent = message.validationMessage;
    message.setAttribute("aria-invalid", "true");
    message.style.backgroundColor = "#ffbbbb";
    message.style.borderColor = "#ffbbbb";
  } else {
    messageError.textContent = "";
    message.removeAttribute("aria-invalid");
    message.style.backgroundColor = "";
    message.style.borderColor = "";
  }
}

function clearErrors() {
  for (let i = 0; i < fields.length; i++) {
    const field = fields[i];

    field.removeAttribute("aria-invalid");
    field.style.backgroundColor = "";
    field.style.borderColor = "";
  }

  nameError.textContent = "";
  emailError.textContent = "";
  messageError.textContent = "";
}

// Clear individual errors when the user edits a field.
const fields = [nameInput, email, message];

// for (let i = 0; i < fields.length; i++) {
//   fields[i].addEventListener("input", showError);
// }

contactForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  showError();

  // Find and focus the first invalid field.
  let firstInvalid = null;

  for (let i = 0; i < fields.length; i++) {
    if (!fields[i].validity.valid) {
      firstInvalid = fields[i];
      break;
    }
  }

  if (firstInvalid) {
    firstInvalid.focus();
    return;
  }

  sendMessage.disabled = true;

  try {
    const response = await fetch(contactForm.action, {
      method: "POST",
      body: new FormData(contactForm),
      headers: {
        Accept: "application/json",
      },
    });

    if (response.ok) {
      formStatus.textContent = "Your message has been sent successfully.";

      contactForm.reset();
      clearErrors();
      formStatus.focus();
    } else {
      formStatus.textContent =
        "Something went wrong. Please send an email directly to example@example.com.";
      formStatus.focus();
    }
  } catch (error) {
    formStatus.textContent =
      "Something went wrong. Please send an email directly to example@example.com.";
    formStatus.focus();
  } finally {
    sendMessage.disabled = false;
  }
});
