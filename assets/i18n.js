(function () {
  var KEY = "hunterscan_lang";

  var T = {
    es: {
      "meta.home":
        "Hunterscan identifica el país de registro GS1 del código de barras. Escaneo offline, sin cuenta. Por Genisys Lab.",
      "meta.privacy":
        "Política de privacidad de Hunterscan (Genisys Lab): escaneo offline, AdMob, Supabase y datos del dispositivo.",
      "title.home": "Hunterscan — Genisys Lab",
      "title.privacy": "Política de privacidad — Hunterscan",
      "nav.home": "Inicio",
      "nav.privacy": "Privacidad",
      "nav.support": "Soporte",
      "nav.how": "Cómo funciona",
      "hero.h1": "Procedencia registral GS1, en tu bolsillo",
      "hero.lead":
        "Escanea el código de barras y conoce el país donde se registró. Offline, sin cuenta y sin inventar el origen del producto.",
      "hero.ctaPrivacy": "Política de privacidad",
      "hero.ctaHow": "Cómo funciona",
      "product.eyebrow": "Producto",
      "product.h2": "Qué hace Hunterscan",
      "product.prose":
        "Hunterscan lee el prefijo GS1 del código de barras (EAN/UPC) en el propio dispositivo y muestra el país de la organización de registro. El resultado GS1 es offline y no crea perfiles de usuario. De forma opcional, con conexión, puede ofrecerte abrir una ficha pública Open*Facts o buscar el código en Google.",
      "product.offline.h3": "100% offline para el escaneo",
      "product.offline.p":
        "La identificación GS1 no necesita cuenta ni envío del código a nuestros servidores.",
      "product.legal.h3": "Aviso legal claro",
      "product.legal.p":
        "El resultado indica el país de registro del código de barras, no el origen de los ingredientes ni el lugar de fabricación del producto.",
      "product.lab.h3": "Genisys Lab",
      "product.lab.p": "Desarrollado y publicado por Genisys Lab.",
      "contact.eyebrow": "Contacto",
      "contact.h2": "Soporte",
      "contact.prose":
        '¿Dudas sobre la app o la privacidad? Escríbenos a <a href="mailto:soporte.genisyslab@gmail.com">soporte.genisyslab@gmail.com</a>.',
      "privacy.h1": "Política de privacidad",
      "privacy.meta":
        "Hunterscan · Genisys Lab · Última actualización: 6 de diciembre de 2026",
      "privacy.note":
        "Hunterscan identifica el país donde la empresa ha registrado el código de barras (GS1). Eso no determina el origen de los ingredientes ni su fabricación.",
      "privacy.s1.h": "1. Responsable",
      "privacy.s1.p":
        'El responsable del tratamiento relacionado con Hunterscan es <strong>Genisys Lab</strong> (editor de la aplicación). Contacto de privacidad y soporte: <a href="mailto:soporte.genisyslab@gmail.com">soporte.genisyslab@gmail.com</a>. Para ejercer derechos o solicitar datos de identificación del responsable, usa ese correo con el asunto «Privacidad / RGPD — Hunterscan».',
      "privacy.s2.h": "2. Qué es Hunterscan",
      "privacy.s2.p":
        "Hunterscan es una aplicación móvil que escanea códigos de barras (EAN/UPC) y muestra el país de registro GS1 asociado al prefijo del código. El motor de identificación funciona íntegramente en el dispositivo (offline).",
      "privacy.s3.h": "3. Sin cuenta y sin recogida de datos personales por Genisys Lab",
      "privacy.s3.p1":
        "Hunterscan no requiere crear una cuenta ni iniciar sesión. Genisys Lab no recoge, a través de la app, nombre, correo, ubicación precisa, contactos ni el historial de códigos escaneados para construir perfiles de usuario.",
      "privacy.s3.p2":
        "Los códigos leídos se procesan localmente para mostrar el país GS1. No enviamos el contenido del código de barras a servidores de Genisys Lab para identificar productos.",
      "privacy.s3.p3":
        "Enriquecimiento opcional: tras un código EAN/UPC válido, si hay conexión, la app puede enviar ese código (GTIN) en segundo plano a las bases abiertas Open Food Facts, Open Beauty Facts y Open Products Facts para comprobar si existe una ficha pública. Si hay coincidencia, puedes abrirla en el navegador; también puedes buscar el código en Google (se abre el navegador a tu petición). Eso no sustituye el resultado GS1 ni crea un historial en servidores de Genisys Lab. Puedes ignorar esos botones; sin red o sin coincidencia, el flujo normal no cambia.",
      "privacy.s4.h": "4. Permisos del dispositivo",
      "privacy.s4.li1":
        "Cámara: necesaria para escanear el código de barras. La imagen se usa en tiempo real en el dispositivo; no la almacenamos en servidores de Genisys Lab.",
      "privacy.s4.li2":
        "Internet: usada para anuncios (si están activos), configuración remota no personal (Supabase) y, de forma opcional, consultas a Open*Facts tras un escaneo válido.",
      "privacy.s5.h": "5. Publicidad (Google AdMob) e ID de publicidad",
      "privacy.s5.p1":
        "La app puede mostrar anuncios mediante Google AdMob. Google puede utilizar identificadores de publicidad del dispositivo y datos técnicos para servir y medir anuncios, conforme a sus propias políticas.",
      "privacy.s5.p2":
        "Puedes limitar la personalización de anuncios en los ajustes de privacidad de tu dispositivo Android (ajustes de anuncios / ID de publicidad / anuncios personalizados, según la versión del sistema).",
      "privacy.s5.p3":
        'Más información: <a href="https://policies.google.com/privacy" rel="noopener noreferrer" target="_blank">Política de privacidad de Google</a> y <a href="https://support.google.com/admob/answer/6128543" rel="noopener noreferrer" target="_blank">privacidad en AdMob</a>.',
      "privacy.s5.p4":
        "Base jurídica (UE): el tratamiento ligado a la publicidad lo realiza Google como proveedor independiente según sus políticas y, cuando aplique, el consentimiento o las opciones de privacidad del sistema Android. Genisys Lab no construye perfiles publicitarios propios.",
      "privacy.s6.h": "6. Configuración remota (Supabase)",
      "privacy.s6.p":
        "Hunterscan puede consultar de forma periódica un backend de configuración en Supabase (opciones remotas: anuncios activos, mantenimiento, identificadores de anuncios, y flags de enriquecimiento opcional Open*Facts / búsqueda en Google, etc.). Esa configuración no incluye tu identidad ni el historial de escaneos. La consulta puede implicar el tratamiento de datos técnicos de conexión por el proveedor (p. ej. dirección IP) fuera del Espacio Económico Europeo, con las salvaguardas que ofrezca ese proveedor.",
      "privacy.s7.h": "7. Preferencias locales (app)",
      "privacy.s7.p":
        "Algunas opciones de interfaz (por ejemplo, modo zurdo e idioma de la app) se guardan solo en el dispositivo mediante almacenamiento local.",
      "privacy.s8.h": "8. Sitio web hunterscanapp.com",
      "privacy.s8.p":
        "Este sitio es estático (GitHub Pages). No usa cookies de analítica ni formularios. Solo puede guardar en el navegador la preferencia de idioma (localStorage). Las tipografías se sirven desde el propio dominio; no se cargan fuentes desde servidores de Google al visitar la web.",
      "privacy.s9.h": "9. Menores",
      "privacy.s9.p":
        "Hunterscan no está dirigida a niños. No recopilamos de forma consciente datos personales de menores.",
      "privacy.s10.h": "10. Conservación y seguridad",
      "privacy.s10.p":
        "Al no operar una cuenta de usuario ni un historial de escaneos en nuestros servidores, no conservamos ese tipo de datos personales. Las medidas de seguridad del anuncio y del SDK publicitario dependen de Google; las del backend de configuración, de Supabase.",
      "privacy.s11.h": "11. Tus derechos",
      "privacy.s11.p1":
        "Según tu jurisdicción (por ejemplo, RGPD en la UE), puedes solicitar información o ejercer derechos relacionados con datos personales (acceso, rectificación, oposición, limitación, portabilidad, etc.). Para Hunterscan, al no gestionar cuentas ni ficheros de escaneos, las solicitudes se atienden principalmente respecto a comunicaciones que nos envíes por correo y a la información tratada por terceros (Google AdMob/búsqueda, Supabase, Open*Facts) según sus canales.",
      "privacy.s11.p2":
        'Contacto: <a href="mailto:soporte.genisyslab@gmail.com">soporte.genisyslab@gmail.com</a>.',
      "privacy.s11.p3":
        'Los residentes en la UE pueden presentar una reclamación ante la autoridad de control de su Estado miembro. En España: <a href="https://www.aepd.es/" rel="noopener noreferrer" target="_blank">Agencia Española de Protección de Datos (AEPD)</a>.',
      "privacy.s12.h": "12. Cambios",
      "privacy.s12.p":
        "Podemos actualizar esta política. La fecha de «Última actualización» refleja la versión vigente. Te recomendamos revisarla en esta URL cuando haya cambios relevantes.",
      "privacy.s13.h": "13. Contacto",
      "privacy.s13.p":
        'Genisys Lab — Hunterscan<br /><a href="mailto:soporte.genisyslab@gmail.com">soporte.genisyslab@gmail.com</a><br />Sitio: <a href="https://hunterscanapp.com/">https://hunterscanapp.com/</a>',
      "lang.label": "Idioma",
    },
    en: {
      "meta.home":
        "Hunterscan identifies the GS1 registration country of a barcode. Offline scanning, no account. By Genisys Lab.",
      "meta.privacy":
        "Hunterscan (Genisys Lab) privacy policy: offline scanning, AdMob, Supabase, and device data.",
      "title.home": "Hunterscan — Genisys Lab",
      "title.privacy": "Privacy policy — Hunterscan",
      "nav.home": "Home",
      "nav.privacy": "Privacy",
      "nav.support": "Support",
      "nav.how": "How it works",
      "hero.h1": "GS1 registration origin, in your pocket",
      "hero.lead":
        "Scan the barcode and see the country where it was registered. Offline, no account, and no claim about the product’s true origin.",
      "hero.ctaPrivacy": "Privacy policy",
      "hero.ctaHow": "How it works",
      "product.eyebrow": "Product",
      "product.h2": "What Hunterscan does",
      "product.prose":
        "Hunterscan reads the GS1 prefix of a barcode (EAN/UPC) on your device and shows the registration organization country. The GS1 result is offline and does not build user profiles. Optionally, when online, it may offer to open a public Open*Facts product page or search the code on Google.",
      "product.offline.h3": "100% offline for scanning",
      "product.offline.p":
        "GS1 identification needs no account and does not send the code to our servers.",
      "product.legal.h3": "Clear legal notice",
      "product.legal.p":
        "The result shows the barcode registration country, not the origin of ingredients or the product’s manufacturing location.",
      "product.lab.h3": "Genisys Lab",
      "product.lab.p": "Developed and published by Genisys Lab.",
      "contact.eyebrow": "Contact",
      "contact.h2": "Support",
      "contact.prose":
        'Questions about the app or privacy? Email us at <a href="mailto:soporte.genisyslab@gmail.com">soporte.genisyslab@gmail.com</a>.',
      "privacy.h1": "Privacy policy",
      "privacy.meta":
        "Hunterscan · Genisys Lab · Last updated: December 6, 2026",
      "privacy.note":
        "Hunterscan identifies the country where the company registered the barcode (GS1). That does not determine the origin of ingredients or their manufacture.",
      "privacy.s1.h": "1. Controller",
      "privacy.s1.p":
        'The controller for processing related to Hunterscan is <strong>Genisys Lab</strong> (app publisher). Privacy and support contact: <a href="mailto:soporte.genisyslab@gmail.com">soporte.genisyslab@gmail.com</a>. To exercise rights or request controller identification details, use that address with the subject “Privacy / GDPR — Hunterscan”.',
      "privacy.s2.h": "2. What Hunterscan is",
      "privacy.s2.p":
        "Hunterscan is a mobile app that scans barcodes (EAN/UPC) and shows the GS1 registration country linked to the code prefix. Identification runs entirely on the device (offline).",
      "privacy.s3.h": "3. No account and no personal data collection by Genisys Lab",
      "privacy.s3.p1":
        "Hunterscan does not require creating an account or signing in. Through the app, Genisys Lab does not collect name, email, precise location, contacts, or scan history to build user profiles.",
      "privacy.s3.p2":
        "Scanned codes are processed locally to show the GS1 country. We do not send barcode contents to Genisys Lab servers to identify products.",
      "privacy.s3.p3":
        "Optional enrichment: after a valid EAN/UPC, if online, the app may send that code (GTIN) in the background to the open databases Open Food Facts, Open Beauty Facts and Open Products Facts to check whether a public product page exists. If there is a match, you can open it in the browser; you can also search the code on Google (the browser opens at your request). That does not replace the GS1 result and does not create scan history on Genisys Lab servers. You can ignore those buttons; without network or without a match, the normal flow is unchanged.",
      "privacy.s4.h": "4. Device permissions",
      "privacy.s4.li1":
        "Camera: required to scan the barcode. The image is used in real time on the device; we do not store it on Genisys Lab servers.",
      "privacy.s4.li2":
        "Internet: used for ads (if enabled), non-personal remote configuration (Supabase), and optionally Open*Facts queries after a valid scan.",
      "privacy.s5.h": "5. Advertising (Google AdMob) and advertising ID",
      "privacy.s5.p1":
        "The app may show ads via Google AdMob. Google may use device advertising identifiers and technical data to serve and measure ads under its own policies.",
      "privacy.s5.p2":
        "You can limit ad personalization in your Android privacy settings (ads / advertising ID / personalized ads options, depending on system version).",
      "privacy.s5.p3":
        'More information: <a href="https://policies.google.com/privacy" rel="noopener noreferrer" target="_blank">Google Privacy Policy</a> and <a href="https://support.google.com/admob/answer/6128543" rel="noopener noreferrer" target="_blank">AdMob privacy</a>.',
      "privacy.s5.p4":
        "Legal basis (EU): advertising-related processing is carried out by Google as an independent provider under its policies and, where applicable, consent or Android privacy settings. Genisys Lab does not build its own advertising profiles.",
      "privacy.s6.h": "6. Remote configuration (Supabase)",
      "privacy.s6.p":
        "Hunterscan may periodically fetch a configuration backend on Supabase (remote options: ads active, maintenance, ad unit IDs, and optional Open*Facts / Google search enrichment flags, etc.). That configuration does not include your identity or scan history. The request may involve processing of technical connection data by the provider (e.g. IP address) outside the European Economic Area, subject to that provider’s safeguards.",
      "privacy.s7.h": "7. Local preferences (app)",
      "privacy.s7.p":
        "Some UI options (for example left-handed mode and app language) are stored only on the device via local storage.",
      "privacy.s8.h": "8. Website hunterscanapp.com",
      "privacy.s8.p":
        "This site is static (GitHub Pages). It does not use analytics cookies or forms. It may only store your language preference in the browser (localStorage). Fonts are served from this domain; the site does not load fonts from Google servers when you visit.",
      "privacy.s9.h": "9. Children",
      "privacy.s9.p":
        "Hunterscan is not directed at children. We do not knowingly collect personal data from minors.",
      "privacy.s10.h": "10. Retention and security",
      "privacy.s10.p":
        "Because we do not run user accounts or scan history on our servers, we do not retain that kind of personal data. Ad and SDK security measures depend on Google; configuration backend security depends on Supabase.",
      "privacy.s11.h": "11. Your rights",
      "privacy.s11.p1":
        "Depending on your jurisdiction (for example GDPR in the EU), you may request information or exercise rights related to personal data (access, rectification, objection, restriction, portability, etc.). For Hunterscan, since we do not manage accounts or scan files, requests mainly cover emails you send us and data processed by third parties (Google AdMob/search, Supabase, Open*Facts) through their channels.",
      "privacy.s11.p2":
        'Contact: <a href="mailto:soporte.genisyslab@gmail.com">soporte.genisyslab@gmail.com</a>.',
      "privacy.s11.p3":
        'EU residents may lodge a complaint with their member-state supervisory authority. In Spain: <a href="https://www.aepd.es/" rel="noopener noreferrer" target="_blank">Spanish Data Protection Agency (AEPD)</a>.',
      "privacy.s12.h": "12. Changes",
      "privacy.s12.p":
        "We may update this policy. The “Last updated” date reflects the current version. Please review it at this URL when material changes are published.",
      "privacy.s13.h": "13. Contact",
      "privacy.s13.p":
        'Genisys Lab — Hunterscan<br /><a href="mailto:soporte.genisyslab@gmail.com">soporte.genisyslab@gmail.com</a><br />Site: <a href="https://hunterscanapp.com/">https://hunterscanapp.com/</a>',
      "lang.label": "Language",
    },
  };

  function detect() {
    try {
      var saved = localStorage.getItem(KEY);
      if (saved === "es" || saved === "en") return saved;
    } catch (e) {}
    var nav = (navigator.language || "en").toLowerCase();
    return nav.indexOf("es") === 0 ? "es" : "en";
  }

  function apply(lang) {
    lang = lang === "es" ? "es" : "en";
    var dict = T[lang];
    document.documentElement.lang = lang;
    document.documentElement.setAttribute("data-lang", lang);
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (dict[k] == null) return;
      if (el.hasAttribute("data-i18n-html")) el.innerHTML = dict[k];
      else el.textContent = dict[k];
    });
    var meta = document.querySelector('meta[name="description"]');
    var page = document.body.getAttribute("data-page") || "home";
    if (meta) {
      meta.setAttribute(
        "content",
        page === "privacy" ? dict["meta.privacy"] : dict["meta.home"]
      );
    }
    document.title =
      page === "privacy" ? dict["title.privacy"] : dict["title.home"];
    var ogTitle = document.querySelector('meta[property="og:title"]');
    var ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogTitle) {
      ogTitle.setAttribute(
        "content",
        page === "privacy" ? dict["title.privacy"] : dict["title.home"]
      );
    }
    if (ogDesc) {
      ogDesc.setAttribute(
        "content",
        page === "privacy" ? dict["meta.privacy"] : dict["meta.home"]
      );
    }
    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.setAttribute(
        "aria-pressed",
        btn.getAttribute("data-lang") === lang ? "true" : "false"
      );
      btn.classList.toggle("is-active", btn.getAttribute("data-lang") === lang);
    });
    var group = document.querySelector(".lang-switch");
    if (group) group.setAttribute("aria-label", dict["lang.label"]);
    document.documentElement.classList.add("i18n-ready");
    try {
      localStorage.setItem(KEY, lang);
    } catch (e) {}
  }

  window.HunterI18n = {
    apply: apply,
    detect: detect,
    set: function (lang) {
      apply(lang);
    },
  };

  document.addEventListener("DOMContentLoaded", function () {
    apply(detect());
    document.querySelectorAll("[data-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        apply(btn.getAttribute("data-lang"));
      });
    });
  });
})();
