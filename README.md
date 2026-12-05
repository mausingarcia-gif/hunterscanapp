# hunterscanapp.com

Sitio estático de **Hunterscan** (Genisys Lab) para GitHub Pages.

| Ruta | Contenido |
|------|-----------|
| `/` | Landing |
| `/privacy.html` | Política de privacidad |
| Contacto | soporte.genisyslab@gmail.com |

## GitHub Pages

- Repo: público `mausingarcia-gif/hunterscanapp`
- Source: branch `main` · carpeta `/` (raíz)
- Custom domain configurado: `hunterscanapp.com` (archivo `CNAME`)
- Mientras el DNS no apunte a GitHub, la web carga en:
  https://mausingarcia-gif.github.io/hunterscanapp/

## DNS pendiente (DonDominio u otro)

Sustituye el parking actual (`31.214.178.55` / `parkingsrv0.dondominio.com`) por:

| Tipo | Host | Valor |
|------|------|--------|
| A | `@` (o en blanco) | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `mausingarcia-gif.github.io` |

Quita o sustituye cualquier A/CNAME viejo de parking del dominio.

## HTTPS

1. Espera a que DNS propague (minutos–horas).
2. En GitHub → Settings → Pages: el dominio debe quedar **verificado / DNS check OK**.
3. Activa **Enforce HTTPS** (el certificado lo emite GitHub; a veces tarda un rato tras verificar el dominio).

Hasta entonces `https://hunterscanapp.com` no cargará; `http://` puede seguir mostrando el parking del registrador.
