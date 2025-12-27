
/**********************************************************************/
/****************************INICIO PARTE 1 ||---->********************/
/**********************************************************************/

// API para obtener datos de un usuario
const obtenerUsuario = (id, callback) => {
  // Simula una demora aleatoria entre 0.5 y 1.5 segundos
  const demora = Math.random() * 1000 + 500;
  setTimeout(() => {
    // Simula un posible error
    if (!id) {
      callback('[Callbacks] Error: ID de usuario no proporcionado.', null);
      return;
    }
    console.log(`[Callbacks] Buscando usuario con ID: ${id}...`);
    const usuario = { id: id, nombre: 'John Doe', email: 'john.doe@example.com' };
    callback(null, usuario);
  }, demora);
};

// API para obtener los posts de un usuario
const obtenerPosts = (userId, callback) => {
  const demora = Math.random() * 1000 + 500;
  setTimeout(() => {
    if (!userId) {
      callback('[Callbacks] Error: ID de usuario no proporcionado para buscar posts.', null);
      return;
    }
    console.log(`[Callbacks] Buscando posts del usuario con ID: ${userId}...`);
    const posts = [
      { id: 101, titulo: ' [Callbacks] Mi primer post', contenido: '...' },
      { id: 102, titulo: ' [Callbacks] Mi segundo post', contenido: '...' }
    ];
    callback(null, posts);
  }, demora);
};

// API para obtener los comentarios de un post
const obtenerComentarios = (postId, callback) => {
  const demora = Math.random() * 1000 + 500;
  setTimeout(() => {
    if (!postId) {
      callback(' [Callbacks] Error: ID de post no proporcionado para buscar comentarios.', null);
      return;
    }
    console.log(`[Callbacks] Buscando comentarios del post con ID: ${postId}...`);
    const comentarios = [
      { id: 1, texto: '¡Excelente post!' },
      { id: 2, texto: 'Muy informativo, gracias.' }
    ];
    callback(null, comentarios);
  }, demora);
};

//Parte l "Callback Hell"
  console.log("\n >>> INICIANDO FLUJO CON CALLBACKS <<< \n");

obtenerUsuario(1, (err, usuario) => {
  if (err) {
    return console.error(err);
  }
  obtenerPosts(usuario.id, (err, posts) => {
    if (err) {
      return console.error(err);
    }
    obtenerComentarios(posts[0].id, (err, comentarios) => {
      if (err) {
        return console.error(err);
      }
      comentarios.forEach(comentario => {
        console.log(`[Callbacks] Comentario: ${comentario.texto}`);
      });
    });
  });
});
/**********************************************************************/
/**********************---->||FIN PARTE 1******************************/
/**********************************************************************/

/**********************************************************************/
/****************************INICIO PARTE 2 ||---->********************/
/**********************************************************************/
// //Parte 2: Refactorizando con Promesas
// //Convertir las funciones de API para que retornen Promesas en lugar de usar callbacks

// // API para obtener datos de un usuario con Promesas
//   API para obtener datos de un usuario con Promesas
 const obtenerUsuarioPromesa = (id) => {
   return new Promise((resolve, reject) => {
     const demora = Math.random() * 1000 + 500;
     setTimeout(() => {
       if (!id) {
         reject("Error: ID de usuario no proporcionado.");  //Reemplaza al callback de error
       } else {
         console.log(`Buscando usuario con ID: ${id}...`);
         const datos = {
           id: id,
           nombre: "John Doe",
           email: "john.doe@example.com",
         };
         resolve(datos);  //Reemplaza al callback de éxito
       }
     }, demora);
   });
 };

 // API para obtener los posts de un usuario con Promesas
 const obtenerPostsPromesa = (userId) => {
   return new Promise((resolve, reject) => {
     const demora = Math.random() * 1000 + 500;
     setTimeout(() => {
       if (!userId) {
         reject(' Error: ID de usuario no proporcionado para buscar posts.');
       } else {
         console.log(`Buscando posts del usuario con ID: ${userId}...`);
         const posts = [
           { id: 101, titulo: 'Mi primer post', contenido: '...' },
           { id: 102, titulo: 'Mi segundo post', contenido: '...' }
         ];
         resolve(posts);
       }
     }, demora);
   });
 };

  // API para obtener los comentarios de un post
 const obtenerComentariosPromesa = (postId) => {
   return new Promise((resolve, reject) => {
     const demora = Math.random() * 1000 + 500;
     setTimeout(() => {
       if (!postId) {
         reject('Error: ID de post no proporcionado para buscar comentarios.');
       } else {
         console.log(` Buscando comentarios del post con ID: ${postId}...`);
         const comentarios = [
           { id: 1, texto: '¡Excelente post!' },
           { id: 2, texto: 'Muy informativo, gracias.' }
         ];
         resolve(comentarios);
       }
     }, demora);
   });
 };

  // Ejecución de la cadena de promesas
  console.log("\n >>> INICIANDO FLUJO CON PROMESAS (.then) <<< \n");
 obtenerUsuarioPromesa(1)
   .then((usuario) => {
     //  Retornamos la siguiente promesa para que el próximo .then la reciba
     return obtenerPostsPromesa(usuario.id);
   })
   .then((posts) => {
      // Usamos el ID del primer post
     return obtenerComentariosPromesa(posts[0].id);
   })
   .then((comentarios) => {
      // Finalmente manejamos el resultado final
     console.log(" [PROMESAS] Comentarios obtenidos (Promesas):", comentarios);
   })
   .catch((error) => {
      // Un solo catch atrapa errores de CUALQUIERA de los pasos anteriores
     console.error(" [PROMESAS]Hubo un problema en la cadena:", error);
   });
// /**********************************************************************/
// /**********************---->||FIN PARTE 2******************************/
// /**********************************************************************/


/**********************************************************************/
/****************************INICIO PARTE 3 ||---->********************/
/**********************************************************************/
// API para obtener datos de un usuario con Async/Await
async function mostrarPerfilDeUsuario() {
  try {
    // Aquí usamos las funciones de promesa que ya definiste en la Parte 2
    // Esto es lo que pide la consigna al decir "llama a tus funciones de promesa"
    
    const usuario = await obtenerUsuarioPromesa(1);
    const posts = await obtenerPostsPromesa(usuario.id);
    const comentarios = await obtenerComentariosPromesa(posts[0].id);

    console.log("[ASYNC/AWAIT]  Resultado final con Async/Await:", comentarios);
  } catch (error) {
    console.error("[ASYNC/AWAIT] Error en el proceso Async/Await:", error);
  }
}

// Ejecución
  console.log("\n >>> INICIANDO FLUJO CON ASYNC/AWAIT <<< \n");

mostrarPerfilDeUsuario();
/**********************************************************************/
/**********************---->||FIN PARTE 3******************************/
/**********************************************************************/  