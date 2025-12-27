🛠️ E4-M4 Ejercicio
Simulación de Consulta a Múltiples APIs (Asincronía) 🌐

Objetivo:

Comprender y aplicar los diferentes mecanismos de la programación asíncrona en JavaScript para gestionar operaciones dependientes que simulan una demora, como las consultas a una API. Refactorizarás el mismo problema utilizando Callbacks, Promesas y Async/Await para distinguir sus ventajas y desventajas.

Escenario del Problema:

Imagina que necesitas construir el perfil de un usuario para una aplicación. Para ello, debes consultar tres "APIs" diferentes en un orden específico:

    Primero, obtienes los datos básicos del usuario.

    Luego, con el ID del usuario, obtienes sus posts.

    Finalmente, con el primer post, obtienes sus comentarios.

Cada consulta a la "API" tarda un tiempo aleatorio en responder. Hemos preparado unas funciones que simulan este comportamiento.

Código Base (Copia este código en tu archivo app.js para empezar

/*
  Simulación de Funciones de API
  Estas funciones simulan llamadas a una red. No las modifiques.
*/

// API para obtener datos de un usuario
const obtenerUsuario = (id, callback) => {
  // Simula una demora aleatoria entre 0.5 y 1.5 segundos
  const demora = Math.random() * 1000 + 500;
  setTimeout(() => {
    // Simula un posible error
    if (!id) {
      callback('Error: ID de usuario no proporcionado.', null);
      return;
    }
    console.log(`Buscando usuario con ID: ${id}...`);
    const usuario = { id: id, nombre: 'John Doe', email: 'john.doe@example.com' };
    callback(null, usuario);
  }, demora);
};

// API para obtener los posts de un usuario
const obtenerPosts = (userId, callback) => {
  const demora = Math.random() * 1000 + 500;
  setTimeout(() => {
    if (!userId) {
      callback('Error: ID de usuario no proporcionado para buscar posts.', null);
      return;
    }
    console.log(`Buscando posts del usuario con ID: ${userId}...`);
    const posts = [
      { id: 101, titulo: 'Mi primer post', contenido: '...' },
      { id: 102, titulo: 'Mi segundo post', contenido: '...' }
    ];
    callback(null, posts);
  }, demora);
};

// API para obtener los comentarios de un post
const obtenerComentarios = (postId, callback) => {
  const demora = Math.random() * 1000 + 500;
  setTimeout(() => {
    if (!postId) {
      callback('Error: ID de post no proporcionado para buscar comentarios.', null);
      return;
    }
    console.log(`Buscando comentarios del post con ID: ${postId}...`);
    const comentarios = [
      { id: 1, texto: '¡Excelente post!' },
      { id: 2, texto: 'Muy informativo, gracias.' }
    ];
    callback(null, comentarios);
  }, demora);
};

 

Instrucciones por Parte:

Parte 1: La Solución con Callbacks (El "Callback Hell")

    Llama a la función obtenerUsuario con un ID de tu elección (ej: 1).

    Dentro del callback de obtenerUsuario, una vez que tengas el objeto usuario, llama a obtenerPosts usando el usuario.id.

    Dentro del callback de obtenerPosts, una vez que tengas el array de posts, llama a obtenerComentarios usando el id del primer post (posts[0].id).

    Finalmente, dentro del callback de obtenerComentarios, imprime en la consola los comentarios obtenidos.

    Asegúrate de manejar los posibles errores en cada paso, imprimiendo el error en la consola si ocurre.

Observa la estructura anidada que se forma. Esto es conocido como "Callback Hell" o "Pyramid of Doom".

Parte 2: Refactorización a Promesas

Ahora, reescribiremos las funciones de la API para que retornen Promesas.

    Copia las tres funciones (obtenerUsuario, obtenerPosts, obtenerComentarios) y modifícalas para que ya no acepten un callback. En su lugar, deben retornar una new Promise().

        Dentro de la promesa, si la operación es exitosa, llama a resolve(datos).

        Si ocurre un error, llama a reject(error).

    Usando tus nuevas funciones basadas en promesas, encadena las llamadas con .then():

        Llama a tu obtenerUsuarioPromesa(1).

        En el primer .then(), recibe el usuario y retorna la llamada a obtenerPostsPromesa(usuario.id).

        En el segundo .then(), recibe los posts y retorna la llamada a obtenerComentariosPromesa(posts[0].id).

        En el último .then(), recibe los comentarios y muéstralos en la consola.

    Añade un único bloque .catch() al final de la cadena para capturar cualquier error que pueda ocurrir en cualquiera de las promesas.

Compara la legibilidad y la estructura lineal de este código con el de la Parte 1.

Parte 3: La Solución Moderna con Async/Await

    Crea una función asíncrona (async function) llamada mostrarPerfilDeUsuario.

    Dentro de esta función, utiliza await para llamar a cada una de tus funciones de promesa en secuencia, guardando el resultado en variables (ej: const usuario = await obtenerUsuarioPromesa(1);).

    Utiliza un bloque try...catch para envolver tus llamadas await.

        Dentro del try, realiza las tres llamadas y, al final, imprime los comentarios en la consola.

        Dentro del catch, captura cualquier error que ocurra y muéstralo en la consola.

    Llama a tu función mostrarPerfilDeUsuario() para ejecutar todo el proceso.

Analiza cómo async/await permite escribir código asíncrono que se lee casi como si fuera síncrono, mejorando aún más la claridad.

Conceptos a Aplicar:

    Asincronía: setTimeout, código no bloqueante.

    Callbacks: Paso de funciones como argumentos, manejo de errores manual, "Callback Hell".

    Promesas: new Promise(), resolve, reject, encadenamiento con .then(), manejo centralizado de errores con .catch().

    Async/Await: async, await para sintaxis síncrona, manejo de errores con try...catch.

Entrega:

El trabajo deberá ser entregado a través de un repositorio público en GitHub. Crea un único archivo app.js y separa claramente las tres partes del ejercicio usando comentarios. Por favor, comparte únicamente el enlace a dicho repositorio. 📤