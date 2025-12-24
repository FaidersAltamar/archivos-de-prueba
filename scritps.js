<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Generador de Tienda WhatsApp</title>
    <link rel="stylesheet" href="https://maxcdn.bootstrapcdn.com/font-awesome/4.5.0/css/font-awesome.min.css">
  </head>
  <body>

<!-- Vista previa de la tienda WhatsApp -->
<div id="preview-container">
    <div class="preview-wrapper">
        <header class="preview-header">
            <div class="header-container">
                <a href="#" class="logo" id="previewHeaderLogo">
                    <img src="https://static.whatsapp.net/rsrc.php/yZ/r/JvsnINJ2CZv.svg" alt="WhatsApp">
                </a>
                <nav>
                    <ul>
                        <li><a href="#">Funciones</a></li>
                        <li><a href="#">Privacidad</a></li>
                        <li><a href="#">Ayuda</a></li>
                    </ul>
                </nav>
                <div class="header-buttons">
                    <a href="#" class="btn btn-outline">Iniciar sesión</a>
                    <a href="#" class="btn btn-primary">Descargar</a>
                </div>
            </div>
        </header>

        <main class="preview-main">
            <div class="group-info">
                <div class="group-logo">
                    <a href="#">
                        <img id="previewStoreLogo" src="https://i.imgur.com/XKG32VD.png" alt="Store Logo">
                    </a>
                </div>
                <h1 class="group-title" id="previewStoreName">Mi Tienda Online</h1>
                <p class="group-subtitle" id="previewStoreSubtitle">Tienda Online</p>
                <a href="#" class="join-button" id="previewStoreButton">Unirme al chat</a>
                <p class="download-text">¿Aún no tienes WhatsApp?</p>
                <a href="#" class="download-link">Descargar</a>
            </div>
        </main>

        <footer class="preview-footer">
            <div class="footer-container">
                <div class="footer-section footer-logo">
                    <a href="#">
                        <img src="https://static.whatsapp.net/rsrc.php/yZ/r/JvsnINJ2CZv.svg" alt="WhatsApp">
                    </a>
                </div>
                <div class="footer-section">
                    <h3>Lo que hacemos</h3>
                    <ul>
                        <li><a href="#">Funciones</a></li>
                        <li><a href="#">Blog</a></li>
                    </ul>
                </div>
            </div>
        </footer>
    </div>
</div>

<div class="preview-compact">
<h6 class="preview-title">Vista Previa</h6>
</div>

<!-- Formulario de configuración -->
<div class="config-form">
    <h3>Configurador de Tienda WhatsApp</h3>

    <div class="form-section">
        <h4>Información de la Tienda</h4>
        
        <div class="form-group">
            <label>Nombre de la Tienda:</label>
            <input type="text" id="storeName" value="Mi Tienda Online" class="full-width">
        </div>

        <div class="form-group">
            <label>Subtítulo o Descripción:</label>
            <input type="text" id="storeSubtitle" value="Tienda Online" class="full-width">
        </div>

        <div class="form-group">
            <label>URL del Logo de Tienda:</label>
            <input type="url" id="storeLogoUrl" value="https://i.imgur.com/XKG32VD.png" class="full-width">
        </div>

        <div class="form-group">
            <label>Números de Teléfono WhatsApp:</label>
            <div id="phoneNumbersContainer">
                <div class="phone-number-group">
                    <input type="tel" class="phone-input full-width" placeholder="Ej: 1234567890" value="1234567890">
                    <button type="button" class="remove-phone-btn" onclick="removePhoneNumber(this)" style="display: none;">🗑️</button>
                </div>
            </div>
            <button type="button" id="addPhoneBtn" onclick="addPhoneNumber()" class="add-phone-btn">
                ➕ Agregar número
            </button>
        </div>

        <div class="form-group">
            <label>Mensaje Predeterminado:</label>
            <input type="text" id="defaultMessage" value="Hola, quiero más información" class="full-width">
        </div>

        <div class="form-group">
            <label>Texto del Botón:</label>
            <input type="text" id="buttonText" value="Unirme al chat" class="full-width">
        </div>
    </div>

    <div class="form-section">
        <h4>Píxeles de Seguimiento</h4>
        
        <div class="form-group">
            <label>ID de Píxel de Facebook:</label>
            <input type="text" id="facebookPixelId" placeholder="Ej: 123456789012345" class="full-width">
        </div>

        <div class="form-group">
            <label>ID de Píxel de TikTok:</label>
            <input type="text" id="tiktokPixelId" placeholder="Ej: ABCDEFGHI12345678" class="full-width">
        </div>
    </div>

    <div class="form-section">
        <h4>Personalización</h4>
        
        <div class="form-group">
            <label>Color Principal:</label>
            <input type="color" id="primaryColor" value="#25d366">
        </div>

        <div class="form-group">
            <label>Color Secundario:</label>
            <input type="color" id="secondaryColor" value="#008069">
        </div>
    </div>

    <div class="form-section">
        <h4>Redirección Automática</h4>
        
        <div class="form-group">
            <label>
                <input type="checkbox" id="enableAutoRedirect" class="checkbox-input">
                Activar redirección automática después de un tiempo
            </label>
        </div>

        <div class="form-group" id="autoRedirectTimeGroup" style="display: none;">
            <label>Tiempo de espera (segundos):</label>
            <input type="number" id="autoRedirectTime" value="5" min="1" max="60" class="full-width">
        </div>
    </div>

    <div class="form-section">
        <h4>Redirección por Clic</h4>
        
        <div class="form-group">
            <label>
                <input type="checkbox" id="enableClickRedirect" class="checkbox-input">
                Activar redirección al hacer clic en cualquier parte de la página
            </label>
        </div>
    </div>

    <div class="form-group">
        <button onclick="generateCode()" class="generate-btn">Generar Código</button>
    </div>

    <div class="output-container">
        <textarea id="codeOutput" readonly></textarea>
        <button onclick="copyToClipboard()" class="copy-btn">Copiar Código</button>
    </div>
</div>

<style>
/* Estilos generales */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
}

body {
    background-color: #f5f5f5;
    padding: 0;
}

.preview-compact {
    display: block;
    background-color: #f5f5f5;
    margin: 0;
    padding: 0;
}

.preview-title {
    text-align: center;
    color: #9da6ae;
    font-size: 12px;
    margin: 0;
    padding: 3px 0;
    background-color: #ffffff;
}

/* Estilos para la vista previa */
#preview-container {
    max-width: 100%;
    margin: 0 auto;
    border: 1px solid #e0e0e0;
    border-radius: 10px;
    overflow: hidden;
    background-color: white;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    transform: scale(0.9);
    transform-origin: top center;
    margin-bottom: 0;
}

.preview-wrapper {
    position: relative;
    height: 100%;
    width: 100%;
    max-height: 700px;
    overflow-y: auto;
}

.preview-header {
    background-color: #fff;
    padding: 15px 20px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    position: sticky;
    top: 0;
    z-index: 1000;
}

.header-container {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.logo img {
    height: 30px;
}

nav ul {
    display: flex;
    list-style: none;
    gap: 15px;
}

nav a {
    text-decoration: none;
    color: #54656f;
    font-size: 14px;
}

.header-buttons {
    display: flex;
    gap: 10px;
}

.btn {
    padding: 6px 16px;
    border-radius: 20px;
    font-size: 14px;
    cursor: pointer;
    text-decoration: none;
}

.btn-outline {
    border: 1px solid #54656f;
    color: #54656f;
}

.btn-primary {
    background-color: #25d366;
    color: white;
    border: none;
}

.preview-main {
    padding: 40px 20px;
    text-align: center;
}

.group-info {
    max-width: 400px;
    margin: 0 auto;
}

.group-logo {
    width: 150px;
    height: 150px;
    margin: 0 auto 20px;
    border-radius: 50%;
    overflow: hidden;
    border: none;
    display: flex;
    align-items: center;
    justify-content: center;
}

.group-logo img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 50%;
}

.group-title {
    font-size: 24px;
    color: #41525d;
    margin-bottom: 10px;
}

.group-subtitle {
    color: #667781;
    margin-bottom: 30px;
}

.join-button {
    background-color: #008069;
    color: white;
    padding: 10px 30px;
    border-radius: 25px;
    text-decoration: none;
    display: inline-block;
    margin-bottom: 30px;
}

.download-text {
    color: #667781;
    margin-top: 20px;
}

.download-link {
    color: #0088cc;
    text-decoration: none;
}

.preview-footer {
    background-color: #111b21;
    color: white;
    padding: 30px 20px;
}

.footer-container {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
}

.footer-section h3 {
    color: #fff;
    margin-bottom: 15px;
    font-size: 16px;
}

.footer-section ul {
    list-style: none;
}

.footer-section ul li {
    margin-bottom: 10px;
}

.footer-section a {
    color: #8696a0;
    text-decoration: none;
    font-size: 14px;
}

.footer-logo img {
    height: 30px;
    filter: brightness(0) invert(1);
}

/* Estilos del formulario */
.config-form {
    max-width: 800px;
    margin: 0 auto;
    padding: 25px 30px;
    background: white;
    border-radius: 16px;
    box-shadow: 0 4px 24px rgba(0,0,0,0.08);
}

.config-form h3 {
    text-align: center;
    margin-bottom: 30px;
    color: #41525d;
}

.form-section {
    margin-bottom: 30px;
    padding-bottom: 20px;
    border-bottom: 1px solid #f0f0f0;
}

.form-section h4 {
    margin-bottom: 20px;
    color: #41525d;
}

.form-group {
    margin-bottom: 20px;
}

.form-group label {
    display: block;
    margin-bottom: 8px;
    font-weight: 500;
    color: #41525d;
}

.full-width {
    width: 100%;
    padding: 12px;
    border: 2px solid #e9ecef;
    border-radius: 8px;
    font-size: 14px;
}

input[type="color"] {
    height: 40px;
    width: 100px;
    padding: 5px;
    border: 2px solid #e9ecef;
    border-radius: 8px;
}

.checkbox-input {
    margin-right: 10px;
    transform: scale(1.2);
}

.form-group label:has(.checkbox-input) {
    cursor: pointer;
}

.generate-btn, .copy-btn {
    background-color: #008069;
    color: white;
    border: none;
    padding: 15px;
    border-radius: 8px;
    cursor: pointer;
    font-size: 16px;
    transition: all 0.3s ease;
    width: 100%;
    font-weight: 600;
    margin-top: 10px;
}

.generate-btn:hover, .copy-btn:hover {
    background-color: #00664f;
}

#codeOutput {
    width: 100%;
    height: 200px;
    padding: 20px;
    border: 2px solid #e9ecef;
    border-radius: 12px;
    font-family: monospace;
    font-size: 14px;
    margin: 15px 0;
    resize: vertical;
}

.output-container {
    margin-top: 30px;
}

/* Estilos para números de teléfono */
.phone-number-group {
    display: flex;
    gap: 10px;
    margin-bottom: 10px;
    align-items: center;
}

.phone-input {
    flex: 1;
}

.remove-phone-btn {
    background-color: #dc3545;
    color: white;
    border: none;
    padding: 8px 12px;
    border-radius: 6px;
    cursor: pointer;
    font-size: 16px;
    min-width: 45px;
}

.remove-phone-btn:hover {
    background-color: #c82333;
}

.add-phone-btn {
    background-color: #28a745;
    color: white;
    border: none;
    padding: 10px 15px;
    border-radius: 8px;
    cursor: pointer;
    font-size: 14px;
    margin-top: 10px;
    transition: all 0.3s ease;
}

.add-phone-btn:hover {
    background-color: #218838;
}

@media (max-width: 768px) {
    .preview-wrapper {
        height: 500px;
    }
    
    nav, .header-buttons .btn-outline {
        display: none;
    }
    
    .header-container {
        justify-content: space-between;
    }
}
</style>

<script>
// Funciones para manejar números de teléfono
function addPhoneNumber() {
    const container = document.getElementById('phoneNumbersContainer');
    const phoneGroups = container.querySelectorAll('.phone-number-group');
    
    const newGroup = document.createElement('div');
    newGroup.className = 'phone-number-group';
    newGroup.innerHTML = `
        <input type="tel" class="phone-input full-width" placeholder="Ej: 1234567890">
        <button type="button" class="remove-phone-btn" onclick="removePhoneNumber(this)">🗑️</button>
    `;
    
    container.appendChild(newGroup);
    
    // Mostrar botones de eliminar si hay más de un número
    updateRemoveButtons();
    
    // Agregar event listener al nuevo input
    newGroup.querySelector('.phone-input').addEventListener('input', updatePreview);
}

function removePhoneNumber(button) {
    const container = document.getElementById('phoneNumbersContainer');
    const phoneGroups = container.querySelectorAll('.phone-number-group');
    
    if (phoneGroups.length > 1) {
        button.parentElement.remove();
        updateRemoveButtons();
        updatePreview();
    }
}

function updateRemoveButtons() {
    const container = document.getElementById('phoneNumbersContainer');
    const phoneGroups = container.querySelectorAll('.phone-number-group');
    const removeButtons = container.querySelectorAll('.remove-phone-btn');
    
    removeButtons.forEach(button => {
        button.style.display = phoneGroups.length > 1 ? 'block' : 'none';
    });
}

function getPhoneNumbers() {
    const phoneInputs = document.querySelectorAll('.phone-input');
    const numbers = [];
    phoneInputs.forEach(input => {
        const number = input.value.trim();
        if (number) {
            numbers.push(number);
        }
    });
    return numbers;
}

function generateWhatsAppUrl(phoneNumber, message) {
    const encodedMessage = encodeURIComponent(message);
    return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
}

// Actualizar vista previa en tiempo real
function updatePreview() {
    // Actualizar nombre de la tienda
    document.getElementById('previewStoreName').textContent = document.getElementById('storeName').value;
    
    // Actualizar subtítulo
    document.getElementById('previewStoreSubtitle').textContent = document.getElementById('storeSubtitle').value;
    
    // Actualizar logo
    document.getElementById('previewStoreLogo').src = document.getElementById('storeLogoUrl').value;
    
    // Actualizar botón con el primer número de teléfono
    const phoneNumbers = getPhoneNumbers();
    const defaultMessage = document.getElementById('defaultMessage').value;
    const previewButton = document.getElementById('previewStoreButton');
    
    if (phoneNumbers.length > 0) {
        previewButton.href = generateWhatsAppUrl(phoneNumbers[0], defaultMessage);
    }
    previewButton.textContent = document.getElementById('buttonText').value;
    
    // Actualizar colores
    const primaryColor = document.getElementById('primaryColor').value;
    const secondaryColor = document.getElementById('secondaryColor').value;
    
    document.querySelector('.btn-primary').style.backgroundColor = primaryColor;
    document.querySelector('.join-button').style.backgroundColor = secondaryColor;
}

// Funciones para manejar checkboxes de redirección
function toggleAutoRedirectTime() {
    const enableAutoRedirect = document.getElementById('enableAutoRedirect');
    const autoRedirectTimeGroup = document.getElementById('autoRedirectTimeGroup');
    
    if (enableAutoRedirect.checked) {
        autoRedirectTimeGroup.style.display = 'block';
    } else {
        autoRedirectTimeGroup.style.display = 'none';
    }
}

function toggleClickRedirect() {
    const enableClickRedirect = document.getElementById('enableClickRedirect');
    // Esta función se puede usar para futuras validaciones si es necesario
}

// Generar código HTML completo basado en la configuración
function generateCode() {
    const storeName = document.getElementById('storeName').value;
    const storeSubtitle = document.getElementById('storeSubtitle').value;
    const storeLogoUrl = document.getElementById('storeLogoUrl').value;
    const phoneNumbers = getPhoneNumbers();
    const defaultMessage = document.getElementById('defaultMessage').value;
    const buttonText = document.getElementById('buttonText').value;
    const facebookPixelId = document.getElementById('facebookPixelId').value;
    const tiktokPixelId = document.getElementById('tiktokPixelId').value;
    const primaryColor = document.getElementById('primaryColor').value;
    const secondaryColor = document.getElementById('secondaryColor').value;
    const enableAutoRedirect = document.getElementById('enableAutoRedirect').checked;
    const autoRedirectTime = document.getElementById('autoRedirectTime').value;
    const enableClickRedirect = document.getElementById('enableClickRedirect').checked;
    
    // Validar que haya al menos un número de teléfono
    if (phoneNumbers.length === 0) {
        alert('Por favor, agrega al menos un número de teléfono.');
        return;
    }
    
    let pixelCode = '';
    
    // Agregar código de píxel de Facebook si se proporciona ID
    if (facebookPixelId) {
        pixelCode += `
    <!-- Facebook Pixel Code -->
    <script>
      !(function (f, b, e, v, n, t, s) {
        if (f.fbq) return;
        n = f.fbq = function () {
          n.callMethod
            ? n.callMethod.apply(n, arguments)
            : n.queue.push(arguments);
        };
        if (!f._fbq) f._fbq = n;
        n.push = n;
        n.loaded = !0;
        n.version = "2.0";
        n.queue = [];
        t = b.createElement(e);
        t.async = !0;
        t.src = v;
        s = b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t, s);
      })(
        window,
        document,
        "script",
        "https://connect.facebook.net/en_US/fbevents.js"
      );
      fbq("init", "${facebookPixelId}");
      fbq("track", "PageView");

      // Función para rastrear el evento de lead cuando hacen clic
      function trackLeadEvent(redirect = false) {
        fbq("track", "Lead");
        return true;
      }
    <\/script>
    <noscript>
      <img
        height="1"
        width="1"
        style="display: none"
        src="https://www.facebook.com/tr?id=${facebookPixelId}&ev=PageView&noscript=1"
      />
    </noscript>
    <!-- End Facebook Pixel Code -->`;
    }
    
    // Agregar código de píxel de TikTok si se proporciona ID
    if (tiktokPixelId) {
        pixelCode += `
    <!-- TikTok Pixel Code Start -->
    <script>
      !function (w, d, t) {
        w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(
        var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js",o=n&&n.partner;ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=r,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};n=document.createElement("script")
        ;n.type="text/javascript",n.async=!0,n.src=r+"?sdkid="+e+"&lib="+t;e=document.getElementsByTagName("script")[0];e.parentNode.insertBefore(n,e)};
      
        ttq.load('${tiktokPixelId}');
        ttq.page();
      }(window, document, 'ttq');
    <\/script>
    <!-- TikTok Pixel Code End -->`;
    }
    
    // Crear JavaScript para números aleatorios
    const phoneNumbersArray = JSON.stringify(phoneNumbers);
    const encodedMessage = encodeURIComponent(defaultMessage);
    
    const randomPhoneScript = `
    <script>
      // Array de números de teléfono
      const phoneNumbers = ${phoneNumbersArray};
      const defaultMessage = "${encodedMessage}";
      
      // Función para obtener número aleatorio
      function getRandomWhatsAppUrl() {
        const randomIndex = Math.floor(Math.random() * phoneNumbers.length);
        const selectedPhone = phoneNumbers[randomIndex];
        return \`https://wa.me/\${selectedPhone}?text=\${defaultMessage}\`;
      }
      
      // Función para redirigir a WhatsApp con número aleatorio
      function redirectToWhatsApp() {
        window.location.href = getRandomWhatsAppUrl();
        return false;
      }
      
      // Función para manejar clic en toda la página
      function handlePageClick(event) {
        // Evitar redirección si se hace clic en elementos específicos
        if (event.target.tagName === 'INPUT' || 
            event.target.tagName === 'TEXTAREA' || 
            event.target.tagName === 'SELECT' ||
            event.target.closest('a')) {
          return;
        }
        redirectToWhatsApp();
      }
      
      // Configuración de redirección automática
      ${enableAutoRedirect ? `
      // Redirección automática después de ${autoRedirectTime} segundos
      setTimeout(function() {
        redirectToWhatsApp();
      }, ${autoRedirectTime * 1000});
      ` : ''}
      
      // Configuración de redirección por clic
      ${enableClickRedirect ? `
      // Agregar event listener para clic en toda la página
      document.addEventListener('click', handlePageClick);
      ` : ''}
    <\/script>`;

    // Crear el código HTML completo
    const generatedCode = `<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${storeName}</title>
    <link
      rel="icon"
      type="image/png"
      href="https://cdn-icons-png.flaticon.com/512/174/174879.png"
    />
${pixelCode}${randomPhoneScript}
    <style>
      * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
          Oxygen, Ubuntu, Cantarell, "Open Sans", "Helvetica Neue", sans-serif;
      }

      body {
        background-color: #fff;
        cursor: pointer;
        margin: 0;
        padding: 0;
      }

      /* Header styles */
      header {
        background-color: #fff;
        padding: 15px 30px;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        position: fixed;
        width: 100%;
        top: 0;
        z-index: 1000;
      }

      .header-container {
        max-width: 1200px;
        margin: 0 auto;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }

      .logo img {
        height: 40px;
      }

      nav ul {
        display: flex;
        list-style: none;
        gap: 20px;
      }

      nav a {
        text-decoration: none;
        color: #54656f;
        font-size: 15px;
      }

      .header-buttons {
        display: flex;
        gap: 15px;
      }

      .btn {
        padding: 8px 24px;
        border-radius: 25px;
        font-size: 15px;
        cursor: pointer;
        text-decoration: none;
      }

      .btn-outline {
        border: 1px solid #54656f;
        color: #54656f;
      }

      .btn-primary {
        background-color: ${primaryColor};
        color: white;
        border: none;
      }

      /* Main content styles */
      main {
        margin-top: 100px;
        padding: 40px 20px;
        text-align: center;
      }

      .group-info {
        max-width: 400px;
        margin: 0 auto;
      }

      .group-logo {
        width: 200px;
        height: 200px;
        margin: 0 auto 20px;
        border-radius: 50%;
        background-color: transparent;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        border: none;
        box-shadow: none;
      }

      .group-title {
        font-size: 24px;
        color: #41525d;
        margin-bottom: 10px;
      }

      .group-subtitle {
        color: #667781;
        margin-bottom: 30px;
      }

      .join-button {
        background-color: ${secondaryColor};
        color: white;
        padding: 10px 30px;
        border-radius: 25px;
        text-decoration: none;
        display: inline-block;
        margin-bottom: 30px;
      }

      .download-text {
        color: #667781;
        margin-top: 20px;
      }

      .download-link {
        color: #0088cc;
        text-decoration: none;
      }

      /* Footer styles */
      footer {
        background-color: #111b21;
        color: white;
        padding: 40px 20px;
        margin-top: 100px;
      }

      .footer-container {
        max-width: 1200px;
        margin: 0 auto;
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 40px;
      }

      .footer-logo img {
        height: 40px;
        filter: brightness(0) invert(1);
      }

      .footer-section h3 {
        color: #fff;
        margin-bottom: 15px;
        font-size: 16px;
      }

      .footer-section ul {
        list-style: none;
      }

      .footer-section ul li {
        margin-bottom: 10px;
      }

      .footer-section a {
        color: #8696a0;
        text-decoration: none;
        font-size: 14px;
      }

      @media (max-width: 768px) {
        nav {
          display: none;
        }

        .header-buttons .btn-outline {
          display: none;
        }
      }
    </style>
  </head>
  <body ${facebookPixelId ? 'onclick="trackLeadEvent()"' : ''} ${enableClickRedirect ? 'onclick="handlePageClick(event)"' : ''}>
    <header>
      <div class="header-container">
        <a
          href="#"
          class="logo"
          onclick="redirectToWhatsApp(); ${facebookPixelId ? 'trackLeadEvent();' : ''} return false;"
        >
          <img
            src="https://static.whatsapp.net/rsrc.php/yZ/r/JvsnINJ2CZv.svg"
            alt="WhatsApp"
          />
        </a>
        <nav>
          <ul>
            <li>
              <a
                href="#"
                onclick="redirectToWhatsApp(); ${facebookPixelId ? 'trackLeadEvent();' : ''} return false;"
                >Funciones</a
              >
            </li>
            <li>
              <a
                href="#"
                onclick="redirectToWhatsApp(); ${facebookPixelId ? 'trackLeadEvent();' : ''} return false;"
                >Privacidad</a
              >
            </li>
            <li>
              <a
                href="#"
                onclick="redirectToWhatsApp(); ${facebookPixelId ? 'trackLeadEvent();' : ''} return false;"
                >Centro de ayuda</a
              >
            </li>
            <li>
              <a
                href="#"
                onclick="redirectToWhatsApp(); ${facebookPixelId ? 'trackLeadEvent();' : ''} return false;"
                >Blog</a
              >
            </li>
            <li>
              <a
                href="#"
                onclick="redirectToWhatsApp(); ${facebookPixelId ? 'trackLeadEvent();' : ''} return false;"
                >Para empresas</a
              >
            </li>
            <li>
              <a
                href="#"
                onclick="redirectToWhatsApp(); ${facebookPixelId ? 'trackLeadEvent();' : ''} return false;"
                >Aplicaciones</a
              >
            </li>
          </ul>
        </nav>
        <div class="header-buttons">
          <a
            href="#"
            class="btn btn-outline"
            onclick="redirectToWhatsApp(); ${facebookPixelId ? 'trackLeadEvent();' : ''} return false;"
            >Iniciar sesión</a
          >
          <a
            href="#"
            class="btn btn-primary"
            onclick="redirectToWhatsApp(); ${facebookPixelId ? 'trackLeadEvent();' : ''} return false;"
            >Descargar</a
          >
        </div>
      </div>
    </header>

    <main>
      <div class="group-info">
        <div class="group-logo">
          <a
            href="#"
            onclick="redirectToWhatsApp(); ${facebookPixelId ? 'trackLeadEvent();' : ''} return false;"
          >
            <img
              src="${storeLogoUrl}"
              alt="${storeName}"
              style="
                width: 100%;
                height: 100%;
                object-fit: contain;
                border-radius: 50%;
                border: none;
                box-shadow: none;
              "
            />
          </a>
        </div>
        <h1 class="group-title">${storeName}</h1>
        <p class="group-subtitle">${storeSubtitle}</p>
        <a
          href="#"
          class="join-button"
          onclick="redirectToWhatsApp(); ${facebookPixelId ? 'trackLeadEvent();' : ''} return false;"
          >${buttonText}</a
        >
        <p class="download-text">¿Aún no tienes WhatsApp?</p>
        <a
          href="#"
          class="download-link"
          onclick="redirectToWhatsApp(); ${facebookPixelId ? 'trackLeadEvent();' : ''} return false;"
          >Descargar</a
        >
      </div>
    </main>

    <footer>
      <div class="footer-container">
        <div class="footer-section footer-logo">
          <a
            href="#"
            onclick="redirectToWhatsApp(); ${facebookPixelId ? 'trackLeadEvent();' : ''} return false;"
          >
            <img
              src="https://static.whatsapp.net/rsrc.php/yZ/r/JvsnINJ2CZv.svg"
              alt="WhatsApp"
            />
          </a>
        </div>
        <div class="footer-section">
          <h3>Lo que hacemos</h3>
          <ul>
            <li>
              <a
                href="#"
                onclick="redirectToWhatsApp(); ${facebookPixelId ? 'trackLeadEvent();' : ''} return false;"
                >Funciones</a
              >
            </li>
            <li>
              <a
                href="#"
                onclick="redirectToWhatsApp(); ${facebookPixelId ? 'trackLeadEvent();' : ''} return false;"
                >Blog</a
              >
            </li>
          </ul>
        </div>
        <div class="footer-section">
          <h3>Quiénes somos</h3>
          <ul>
            <li>
              <a
                href="#"
                onclick="redirectToWhatsApp(); ${facebookPixelId ? 'trackLeadEvent();' : ''} return false;"
                >Acerca de nosotros</a
              >
            </li>
            <li>
              <a
                href="#"
                onclick="redirectToWhatsApp(); ${facebookPixelId ? 'trackLeadEvent();' : ''} return false;"
                >Empleos</a
              >
            </li>
          </ul>
        </div>
        <div class="footer-section">
          <h3>Usa WhatsApp</h3>
          <ul>
            <li>
              <a
                href="#"
                onclick="redirectToWhatsApp(); ${facebookPixelId ? 'trackLeadEvent();' : ''} return false;"
                >Android</a
              >
            </li>
            <li>
              <a
                href="#"
                onclick="redirectToWhatsApp(); ${facebookPixelId ? 'trackLeadEvent();' : ''} return false;"
                >iPhone</a
              >
            </li>
          </ul>
        </div>
        <div class="footer-section">
          <h3>¿Necesitas ayuda?</h3>
          <ul>
            <li>
              <a
                href="#"
                onclick="redirectToWhatsApp(); ${facebookPixelId ? 'trackLeadEvent();' : ''} return false;"
                >Contáctanos</a
              >
            </li>
            <li>
              <a
                href="#"
                onclick="redirectToWhatsApp(); ${facebookPixelId ? 'trackLeadEvent();' : ''} return false;"
                >Centro de ayuda</a
              >
            </li>
          </ul>
        </div>
      </div>
    </footer>
  </body>
</html>`;

    document.getElementById('codeOutput').value = generatedCode;
}

// Copiar el código generado al portapapeles
async function copyToClipboard() {
    const textarea = document.getElementById('codeOutput');
    const copyButton = document.querySelector('.copy-btn');
    
    try {
        // Usar la API moderna de clipboard si está disponible
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(textarea.value);
        } else {
            // Fallback para navegadores más antiguos
            textarea.select();
            document.execCommand('copy');
        }
        
        copyButton.textContent = '¡Código Copiado!';
        copyButton.style.backgroundColor = '#28a745';
        
        setTimeout(() => {
            copyButton.textContent = 'Copiar Código';
            copyButton.style.backgroundColor = '#008069';
        }, 2000);
        
    } catch (err) {
        console.error('Error al copiar:', err);
        copyButton.textContent = 'Error al copiar';
        
        setTimeout(() => {
            copyButton.textContent = 'Copiar Código';
        }, 2000);
    }
}

// Inicializar cuando el DOM esté cargado
document.addEventListener('DOMContentLoaded', function() {
    // Event listeners para inputs
    document.querySelectorAll('input').forEach(input => {
        input.addEventListener('input', updatePreview);
    });

    // Event listeners específicos para números de teléfono
    document.querySelectorAll('.phone-input').forEach(input => {
        input.addEventListener('input', updatePreview);
    });

    // Event listeners para checkboxes de redirección
    document.getElementById('enableAutoRedirect').addEventListener('change', toggleAutoRedirectTime);
    document.getElementById('enableClickRedirect').addEventListener('change', toggleClickRedirect);

    // Inicializar botones de eliminar
    updateRemoveButtons();
    
    // Inicializar la vista previa
    updatePreview();
});
</script>
</body>
</html>
