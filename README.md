# TecnoFeria FET

Sitio web de la TecnoFeria FET 2027 (Fundación Escuela Tecnológica de Neiva): información de la feria, agenda de charlas de ingeniería de software e inscripción.

**Autor:** José Ángel Gámez Toledo · Interfaces I

## Enlaces
- Sitio publicado: https://joseangelgameztoledo-cloud.github.io/tecnoferia-gamez/
- Mockup en Figma (modo "ver"): PEGAR_ENLACE_DE_FIGMA

## Capturas
![Escritorio](docs/mockup-escritorio.png)
![Móvil](docs/mockup-movil.png)

## Tecnologías
HTML5 semántico, CSS3 (Flexbox, Grid, mobile-first), JavaScript, json-server.

## Ejecutar localmente
1. Clonar: `git clone https://github.com/joseangelgameztoledo-cloud/tecnoferia-gamez.git`
2. Instalar Node.js (https://nodejs.org, versión LTS).
3. Backend, en la carpeta del proyecto: `npx json-server data/db.json --port 3000`
4. Frontend: abrir `index.html` con la extensión Live Server de VS Code.

Si el servidor no está encendido (o en GitHub Pages), la agenda se carga desde `data/db.json`; el envío de inscripciones requiere el servidor local.
