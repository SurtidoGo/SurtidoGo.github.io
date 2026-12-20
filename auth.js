
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
  onAuthStateChanged,
  updateProfile
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

// ==========================================
// CONFIGURACIÓN DE FIREBASE - SURTIDOGO
// ==========================================

const firebaseConfig = {
  apiKey: "AIzaSyAcgsF6GqfaO1DZhVrparEykPZNgAV5eCI",
  authDomain: "surtidogo.firebaseapp.com",
  projectId: "surtidogo",
  storageBucket: "surtidogo.firebasestorage.app",
  messagingSenderId: "612219608912",
  appId: "1:612219608912:web:2674ff0b5a9dfa7ca31655"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

let currentUser = null;

// ==========================================
// ESTILOS DEL FORMULARIO
// ==========================================

const styles = document.createElement("style");

styles.textContent = `
.auth-overlay {
  position: fixed;
  inset: 0;
  z-index: 99999;
  background: rgba(0,0,0,.72);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.auth-box {
  background: white;
  width: 100%;
  max-width: 420px;
  border-radius: 18px;
  padding: 25px;
  color: #172b3b;
  box-shadow: 0 15px 50px rgba(0,0,0,.3);
  position: relative;
}

.auth-box h2 {
  margin: 0 0 8px;
  color: #123879;
  font-size: 24px;
}

.auth-box p {
  margin: 0 0 18px;
  color: #526170;
}

.auth-box input {
  width: 100%;
  box-sizing: border-box;
  padding: 13px;
  margin: 7px 0;
  border: 1px solid #ccd5df;
  border-radius: 9px;
  font-size: 15px;
}

.auth-box button {
  width: 100%;
  padding: 13px;
  margin-top: 12px;
  border: 0;
  border-radius: 9px;
  background: #0862ce;
  color: white;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
}

.auth-box button:disabled {
  opacity: .6;
  cursor: wait;
}

.auth-close {
  position: absolute;
  top: 12px;
  right: 15px;
  width: auto !important;
  padding: 5px 10px !important;
  margin: 0 !important;
  background: transparent !important;
  color: #172b3b !important;
  font-size: 25px !important;
}

.auth-link {
  display: block;
  text-align: center;
  margin-top: 16px;
  color: #0862ce;
  cursor: pointer;
  text-decoration: underline;
  font-size: 14px;
}

.auth-message {
  margin-top: 12px;
  padding: 10px;
  border-radius: 8px;
  background: #fff3cd;
  color: #664d03;
  font-size: 14px;
  display: none;
}
`;

document.head.appendChild(styles);

// ==========================================
// MENSAJES DE ERROR
// ==========================================

function errorMessage(error) {
  const messages = {
    "auth/email-already-in-use": "Este correo ya tiene una cuenta.",
    "auth/invalid-email": "El correo electrónico no es válido.",
    "auth/weak-password": "La contraseña debe tener al menos 6 caracteres.",
    "auth/user-not-found": "No existe una cuenta con ese correo.",
    "auth/wrong-password": "La contraseña es incorrecta.",
    "auth/invalid-credential": "Correo o contraseña incorrectos.",
    "auth/too-many-requests": "Demasiados intentos. Prueba más tarde.",
    "auth/network-request-failed": "Error de conexión. Comprueba Internet."
  };

  return messages[error.code] || `Error Firebase: ${error.code || "sin código"} - ${error.message}`;
}

// ==========================================
// VENTANA DE AUTENTICACIÓN
// ==========================================

function openAuth(mode = "login") {
  closeAuth();

  const overlay = document.createElement("div");
  overlay.className = "auth-overlay";
  overlay.id = "surtidoAuthOverlay";

  overlay.innerHTML = `
    <div class="auth-box">
      <button class="auth-close" id="authClose">×</button>

      <h2 id="authTitle">Iniciar sesión</h2>
      <p id="authSubtitle">Accede a tu cuenta de SurtidoGo.</p>

      <form id="authForm">
        <input
          id="authName"
          type="text"
          placeholder="Tu nombre"
          autocomplete="name"
          style="display:none"
        >

        <input
          id="authEmail"
          type="email"
          placeholder="Correo electrónico"
          autocomplete="email"
          required
        >

        <input
          id="authPassword"
          type="password"
          placeholder="Contraseña"
          autocomplete="current-password"
          required
        >

        <button id="authSubmit" type="submit">
          Iniciar sesión
        </button>
      </form>

      <div id="authMessage" class="auth-message"></div>

      <span class="auth-link" id="authSwitch">
        ¿No tienes cuenta? Crear cuenta
      </span>

      <span class="auth-link" id="authForgot">
        ¿Olvidaste tu contraseña?
      </span>
    </div>
  `;

  document.body.appendChild(overlay);

  const title = overlay.querySelector("#authTitle");
  const subtitle = overlay.querySelector("#authSubtitle");
  const name = overlay.querySelector("#authName");
  const email = overlay.querySelector("#authEmail");
  const password = overlay.querySelector("#authPassword");
  const submit = overlay.querySelector("#authSubmit");
  const form = overlay.querySelector("#authForm");
  const message = overlay.querySelector("#authMessage");
  const switchLink = overlay.querySelector("#authSwitch");
  const forgot = overlay.querySelector("#authForgot");

  let currentMode = mode;

  function showMessage(text) {
    message.textContent = text;
    message.style.display = "block";
  }

  function renderMode() {
    message.style.display = "none";

    if (currentMode === "register") {
      title.textContent = "Crear cuenta";
      subtitle.textContent = "Regístrate en SurtidoGo.";
      name.style.display = "block";
      name.required = true;
      password.style.display = "block";
      password.required = true;
      password.autocomplete = "new-password";
      submit.textContent = "Crear cuenta";
      switchLink.textContent = "¿Ya tienes cuenta? Iniciar sesión";
      forgot.style.display = "none";

    } else if (currentMode === "reset") {
      title.textContent = "Recuperar contraseña";
      subtitle.textContent = "Te enviaremos un enlace a tu correo.";
      name.style.display = "none";
      name.required = false;
      password.style.display = "none";
      password.required = false;
      submit.textContent = "Enviar enlace";
      switchLink.textContent = "Volver a iniciar sesión";
      forgot.style.display = "none";

    } else {
      title.textContent = "Iniciar sesión";
      subtitle.textContent = "Accede a tu cuenta de SurtidoGo.";
      name.style.display = "none";
      name.required = false;
      password.style.display = "block";
      password.required = true;
      password.autocomplete = "current-password";
      submit.textContent = "Iniciar sesión";
      switchLink.textContent = "¿No tienes cuenta? Crear cuenta";
      forgot.style.display = "block";
    }
  }

  switchLink.addEventListener("click", () => {
    currentMode = currentMode === "register" ? "login" : "register";
    renderMode();
  });

  forgot.addEventListener("click", () => {
    currentMode = "reset";
    renderMode();
  });

  overlay.querySelector("#authClose").addEventListener("click", closeAuth);

  overlay.addEventListener("click", event => {
    if (event.target === overlay) closeAuth();
  });

  form.addEventListener("submit", async event => {
    event.preventDefault();

    submit.disabled = true;
    message.style.display = "none";

    try {
      const userEmail = email.value.trim();
      const userPassword = password.value;

      if (currentMode === "register") {
        const userName = name.value.trim();

        if (!userName) {
          throw new Error("Escribe tu nombre.");
        }

        const result = await createUserWithEmailAndPassword(
          auth,
          userEmail,
          userPassword
        );

        await updateProfile(result.user, {
          displayName: userName
        });

        showMessage("¡Cuenta creada correctamente!");
        updateAccountUI(result.user);

        setTimeout(closeAuth, 1200);

      } else if (currentMode === "login") {
        const result = await signInWithEmailAndPassword(
          auth,
          userEmail,
          userPassword
        );

        showMessage("¡Sesión iniciada correctamente!");
        updateAccountUI(result.user);

        setTimeout(closeAuth, 1000);

      } else {
        await sendPasswordResetEmail(auth, userEmail);

        showMessage("Te enviamos un enlace para recuperar tu contraseña.");
      }

    } catch (error) {
      showMessage(
        error.message.startsWith("Escribe")
          ? error.message
          : errorMessage(error)
      );

    } finally {
      submit.disabled = false;
    }
  });

  renderMode();
}

function closeAuth() {
  const overlay = document.getElementById("surtidoAuthOverlay");
  if (overlay) overlay.remove();
}

// ==========================================
// ACTUALIZAR MENÚ SEGÚN EL USUARIO
// ==========================================

function updateAccountUI(user) {
  currentUser = user;

  const entry = document.getElementById("accountEntry");

  if (!entry) return;

  const strong = entry.querySelector("strong");
  const small = entry.querySelector("small");

  if (user) {
    if (strong) {
      strong.textContent = user.displayName || "Mi cuenta";
    }

    if (small) {
      small.textContent = user.email;
    }
  } else {
    if (strong) {
      strong.textContent = "Iniciar sesión / Crear cuenta";
    }

    if (small) {
      small.textContent = "Acceso de clientes";
    }
  }
}

// ==========================================
// BOTÓN MI CUENTA
// ==========================================

function openMyAccount() {
  if (!currentUser) {
    openAuth("login");
    return;
  }

  closeAuth();

  const overlay = document.createElement("div");
  overlay.className = "auth-overlay";
  overlay.id = "surtidoAuthOverlay";

  overlay.innerHTML = `
    <div class="auth-box">
      <button class="auth-close" id="profileClose">×</button>

      <h2>Mi cuenta</h2>
      <p>Bienvenido a SurtidoGo.</p>

      <p><strong>Nombre:</strong> ${
        currentUser.displayName || "Cliente"
      }</p>

      <p><strong>Correo:</strong> ${currentUser.email}</p>

      <button id="logoutButton">Cerrar sesión</button>
    </div>
  `;

  document.body.appendChild(overlay);

  overlay.querySelector("#profileClose").addEventListener("click", closeAuth);

  overlay.querySelector("#logoutButton").addEventListener("click", async () => {
    try {
      await signOut(auth);
      closeAuth();
      alert("Has cerrado sesión correctamente.");
    } catch (error) {
      alert(errorMessage(error));
    }
  });
}

// ==========================================
// BOTONES DEL MENÚ
// ==========================================

document.addEventListener("click", event => {
  const accountEntry = event.target.closest("#accountEntry");

  if (accountEntry) {
    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();

    if (currentUser) {
      openMyAccount();
    } else {
      openAuth("login");
    }

    return;
  }

  const menuButton = event.target.closest(".menu-action");

  if (!menuButton) return;

  const text = menuButton.textContent.toLowerCase();

  if (text.includes("mi cuenta")) {
    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();
    openMyAccount();
  }

  if (text.includes("mis pedidos")) {
    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();

    alert(
      "El historial de pedidos todavía no está conectado. Por ahora puedes realizar tus pedidos por WhatsApp."
    );
  }
}, true);

// ==========================================
// DETECTAR INICIO Y CIERRE DE SESIÓN
// ==========================================

onAuthStateChanged(auth, user => {
  updateAccountUI(user);
});

console.log("SurtidoGo: sistema de cuentas Firebase iniciado.");
