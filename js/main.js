
// Configura aquí el correo que recibirá los mensajes del formulario.
const CONTACT_EMAIL = "valencardona220805@gmail.com"; // Ejemplo: "contacto@tudominio.com"

// Menú de navegación para dispositivos móviles
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#main-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";

    menuButton.setAttribute("aria-expanded", String(!isOpen));
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuButton.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
    });
  });
}

// Actualizar automáticamente el año del footer
const year = document.querySelector("#year");

if (year) {
  year.textContent = new Date().getFullYear();
}

// Formulario de contacto
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.reportValidity()) return;

    if (!CONTACT_EMAIL) {
      if (formStatus) {
        formStatus.textContent =
          "El formulario está listo, pero aún falta configurar el correo de destino en js/main.js. No se ha enviado ningún mensaje.";
      }

      return;
    }

    const data = new FormData(contactForm);

    const subject = encodeURIComponent(
      `Contacto desde Women's Talent Cup: ${data.get("subject")}`
    );

    const body = encodeURIComponent(
      `Nombre: ${data.get("name")}\n` +
      `Correo: ${data.get("email")}\n` +
      `Interés: ${data.get("subject")}\n\n` +
      `Mensaje:\n${data.get("message")}`
    );

    window.location.href =
      `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

    if (formStatus) {
      formStatus.textContent =
        "Se ha preparado un mensaje en tu aplicación de correo. Confirma el envío desde allí.";
    }
  });
}
