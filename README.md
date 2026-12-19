# Titarosca SL

Abre index.html en un navegador. Los enlaces ?estilo=arena y ?estilo=cronica eligen la vista inicial. El selector recuerda la elección. La plantilla, los perfiles del juego, el marcador, el desglose de ataques y la liga funcionan con la última lectura guardada en datos.js.

## Datos públicos

- [ClashFlex](https://clashflex.com/en/clan-members/) proporciona el perfil, los cargos y la guerra del clan #2CGGYRUJJ. Sus rutas públicas de la web pueden cambiar. El importador traduce los rangos del coreano y valida la etiqueta antes de guardar.
- [ClashKing](https://api.clashk.ing/) proporciona las últimas 12 guerras registradas y hasta seis temporadas de liga. Puede haber lagunas. Las estrellas del clan son el marcador oficial de cada guerra y no la suma de todos los ataques.
- El escudo, el lema, la presentación, las redes y la información de Genuine son contenido editorial. La sección de datos corresponde solo al clan principal.

## Actualización

Ejecuta `node actualizar.mjs` con Node 22 o posterior. No requiere claves de Supercell. Si una fuente falla se mantiene su lectura anterior y se informa del fallo. Para previsualizar una importación local recién hecha basta recargar index.html.

El flujo de sincronización se ejecuta al cambiar el importador o su configuración en la rama de pruebas. GitHub solo ejecuta cron desde la rama predeterminada. Al integrar el flujo en main se programan dos lecturas por hora. La página solicita la copia más reciente de datos.js desde GitHub, sin ejecutar el texto remoto. El botón Actualizar vuelve a consultar esa copia. Los cambios del bot por sí solos no generan un despliegue de Pages.

## Verificación

La rama de pruebas ejecuta probar.cjs con Playwright y Chrome en escritorio y móvil. Las capturas quedan en el artefacto vistas de GitHub Actions. Las fuentes tipográficas se distribuyen con sus licencias en fonts/.
## Galería y emblemas

Para publicar fotos, sube los archivos a la carpeta fotos/ y añade sus rutas y textos al array galeria de script.js. El visor admite flechas y Escape. Los enlaces de TikTok e Instagram se editan en la sección redes de index.html.

El escudo SVG de portada es el original. La ficha de nivel usa la insignia del clan obtenida a través de ClashFlex y el CDN de Supercell. El selector de niveles muestra los ocho bordes de referencia, agrupados por los niveles en que se desbloquean.

- Copas de liga de guerra de [ClashKing Assets](https://github.com/ClashKingInc/ClashKingAssets/tree/main/assets/leagues/cwl), en ligas/ con su licencia.
- Ejemplos de bordes de [clash-of-clans-data](https://github.com/chiefpansancolt/clash-of-clans-data/tree/main/images/clan/badges), en niveles/ con su licencia. Se conserva el formato WebP original.
