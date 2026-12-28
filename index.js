const contactForm = document.getElementById("contactForm");

// Create status message element.
const formStatus = document.createElement("span");
formStatus.setAttribute("role", "status");
// formStatus.hidden = true;

const legend = contactForm.querySelector("legend");

legend.insertAdjacentElement("afterend", formStatus);

contactForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name && !email && !message) {
    formStatus.textContent =
      "Something went wrong. Please send an email directly to example@example.com.";
    formStatus.hidden = false;
    return;
  }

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
    } else {
      formStatus.textContent =
        "Something went wrong. Please send an email directly to example@example.com.";
    }
  } catch (error) {
    formStatus.textContent =
      "Something went wrong. Please send an email directly to example@example.com.";
  }

  formStatus.hidden = false;
});
