# Ruta de convivencia y protección escolar

Aplicación web instalable (PWA) para docentes y colectivos de educación básica de Chihuahua. Organiza el contenido de cuatro documentos publicados en el Periódico Oficial del Estado, Anexo al No. 83, del 17 de octubre de 2026: Marco Local de Convivencia Escolar (Acuerdo 141/2026), Protocolo de Protección Docente (Acuerdo 142/2026), Lineamientos para la Atención de Conflictos en el Sector Educativo y Protocolo Único para la violencia hacia niñas, niños y adolescentes.

No es una publicación oficial. Cada paso indica el numeral del documento para contrastarlo.

## Qué hace
- Ruta de actuación del Protocolo Único por tipo de violencia y por a quién se atribuyen los hechos.
- Protección docente: orientador de procedimiento, derechos, recurso de revisión y calculadora de días hábiles.
- Convivencia escolar: prevención, faltas y medidas, atención de incidentes, inconformidades, AEC, Consejo Escolar y lista para el CTE.
- Conflictos entre personal: etapas de los Lineamientos.
- Formatos imprimibles: anexos 1 a 8 del Protocolo Único, formatos RC.01 a RC.12 (completos salvo RC.13 y RC.14) de los Lineamientos y escritos de apoyo para protección docente.
- Directorio de servicios del Protocolo Único y directorio propio del usuario.

## Privacidad
No hay servidor, cuentas ni analítica. Lo que se escribe en un formato no se guarda salvo que se active el borrador local, que caduca a las 72 horas. Las casillas del CTE y el directorio propio viven en localStorage del dispositivo.

## Desarrollo
```bash
npm install
npm run dev
npm test
npm run build
```

La carpeta `dist/` es estática y se puede subir a cualquier hosting (GitHub Pages, Netlify, un servidor institucional). Usa rutas por hash y `base: './'`, así que funciona en subcarpetas sin configuración.

## Límites conocidos
- Los textos de los documentos se tomaron de PDF escaneados con OCR y se contrastaron visualmente solo en las páginas citadas. Antes de difundirla, conviene una revisión completa contra el texto publicado.
- El Protocolo de Protección Docente no publica teléfonos ni correos del Comité Técnico. La aplicación no los inventa.
- El cómputo de días hábiles es un apoyo de la aplicación, no texto de los Acuerdos.
- Los formatos RC.13 y RC.14 de los Lineamientos (convenio de mediación y manifestación de voluntad para remediación) no se reproducen.
