**Prompt:**

Prompt 1 : base de todo, le di las itrucciones claras a la IA para que em cree el inicio de toda la pagina para luego poder trabajar sobre ella y verificar  cambios

Eres un desarrollador React senior. Necesito una aplicación completa que consuma https://www.freetogame.com/api/games, muestre la lista en un grid responsivo con Bootstrap 5, usando colores magenta y amarillo. Implementa operaciones CRUD: agregar juego local con campos título, género y plataforma, editar precargando datos en el formulario, eliminar con confirmación, y persistir todo en localStorage de forma automática. Incluye validación de campos vacíos, no permitir títulos duplicados, sanitización de inputs para prevenir XSS, y manejo de errores con try/catch en el fetch. Usa useState, useEffect y componentes funcionales. Inicializa con Vite. Organiza el proyecto en carpetas separadas: components/ para GameGrid.jsx, GameCard.jsx, GameForm.jsx y GameList.jsx, hooks/ para useGames.js, utils/ para sanitize.js, y App.jsx como punto de entrada. Cada componente en su propio archivo, props tipadas con PropTypes, código comentado en español y con comentarios explicando cada medida de seguridad."

Prompt 2 :este fue para crear unmenu de opciones para agregarle un poco mas de creatividad y dinamismo a la pagina y no quede tan simple 

Agrega un menú de opciones en formato de barra horizontal debajo del buscador de juegos por nombre.
Este menú debe permitir filtrar los juegos por categorías, por ejemplo: Acción, Aventura, Guerra, Deportes, Terror, RPG, entre otras.
Al seleccionar una categoría, los juegos mostrados deben actualizarse dinámicamente sin recargar la página.
El diseño debe ser moderno, responsivo y visualmente integrado con el resto de la interfaz.

Prompt 3 : lo mismo que el prompt anterior, se realizado para agregarle mas dinamismo a la pagina 

Implementa una funcionalidad para que, al hacer clic sobre una card de videojuego, esta se expanda mostrando una vista detallada del juego.
La vista expandida debe incluir información completa, como descripción, categoría, precio, plataforma y una imagen más grande o destacada del juego.
Además, agrega un botón de cierre representado por una “X” en la esquina superior derecha de la card expandida, permitiendo al usuario volver fácilmente a la vista normal.
La expansión debe realizarse de forma dinámica y con una transición visual suave para mejorar la experiencia del usuario.

Prompt 4 :promt final , se utilizo para eliminar etiquetas que genero al usar la api , restructura el codigo y que quede mas ordenado, luego dee eso elimine las carpetas sobrande y codigos que no tengan funcion 

Elimina las etiquetas o textos relacionados con la API que aparecen dentro de las cards de los juegos.
Reestructura completamente el proyecto para mejorar la organización, legibilidad y mantenimiento del código.
Elimina archivos, funciones y recursos innecesarios que no estén siendo utilizados.
Organiza el proyecto en una estructura de carpetas limpia y profesional, separando correctamente HTML, CSS, JavaScript, imágenes y demás recursos.
Además, optimiza el código para que sea más modular, reutilizable y fácil de escalar en futuras actualizaciones.
Mantén buenas prácticas de desarrollo, nombres de archivos claros y una distribución ordenada de componentes y funcionalidades.









