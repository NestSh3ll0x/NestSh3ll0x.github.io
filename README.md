# 💀 Portafolio de Ciberseguridad

Portafolio personal con estética **hacker/terminal**, bilingüe (ES/EN), listo para
desplegar en **GitHub Pages**. Sitio estático: solo HTML, CSS y JS (sin build).

```
cybersec-portfolio/
├── index.html      # Estructura y contenido (edita aquí tu info)
├── style.css       # Estilos (tema terminal/matrix)
├── script.js       # Efecto de tipeo, fondo matrix, toggle ES/EN
├── .nojekyll        # Evita que GitHub Pages procese el sitio con Jekyll
└── assets/          # Pon aquí tus imágenes/PDFs/writeups
```

---

## ✏️ 1. Personaliza tu contenido

Abre `index.html` y reemplaza los *placeholders* (están en MAYÚSCULAS o marcados con `//`):

| Buscar              | Reemplazar por                                   |
|---------------------|--------------------------------------------------|
| `ALIAS_HACKER`      | Tu nombre o alias                                |
| `TU_USUARIO`        | Tu usuario de GitHub / X                          |
| `TU_PERFIL`         | Tu perfil de LinkedIn                             |
| `tu-email@ejemplo.com` | Tu email real                                 |
| Secciones de proyectos | Tus writeups, análisis y herramientas reales  |
| Certificaciones     | Las que tengas o estés cursando                  |

Los textos bilingües usan atributos `data-es="..."` y `data-en="..."`.
Edita **ambos** para mantener español e inglés sincronizados.

---

## 🚀 2. Despliega en GitHub Pages

### Opción A — Sitio principal de usuario (URL corta)

1. Crea en GitHub un repositorio llamado **exactamente** `TU_USUARIO.github.io`
   (público).
2. Desde esta carpeta:

   ```bash
   cd cybersec-portfolio
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/TU_USUARIO.github.io.git
   git push -u origin main
   ```

3. Tu sitio estará en: **https://TU_USUARIO.github.io**
   (puede tardar 1–2 minutos la primera vez).

### Opción B — Como un repo cualquiera

1. Crea un repo con el nombre que quieras (ej. `portfolio`).
2. Haz push igual que arriba (cambiando la URL del remote).
3. En GitHub: **Settings → Pages → Build and deployment**
   - *Source*: `Deploy from a branch`
   - *Branch*: `main` / `/ (root)` → **Save**
4. Tu sitio estará en: **https://TU_USUARIO.github.io/NOMBRE_REPO/**

---

## 🔍 3. Previsualiza en local

Cualquiera de estas opciones abre el sitio en `http://localhost:8000`:

```bash
python3 -m http.server 8000
# o
npx serve .
```

---

## 🛠️ Personalización rápida de colores

En `style.css`, variables al inicio (`:root`):

```css
--green: #00ff6a;   /* color de acento principal */
--cyan:  #38e8ff;   /* acento secundario */
--bg:    #0a0e0a;   /* fondo */
```

---

## ⚖️ Nota ética

Este portafolio es para mostrar trabajo de **hacking ético, pentesting autorizado,
investigación y análisis defensivo de malware**. No publiques muestras de malware
ejecutables, exploits de día cero sin divulgación responsable, ni datos de objetivos
reales sin permiso.
