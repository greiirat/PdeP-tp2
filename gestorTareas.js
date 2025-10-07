// =============================================
// GESTOR DE TAREAS - Programación Estructurada
// =============================================

// ---- Tipos ----
type Tarea = {
    titulo: string;
    descripcion: string;
    estado: string;
    dificultad: string;
    vencimiento: string;
    fechaCreacion: string;
};

// ---- Variables globales ----
let Tareas: Tarea[] = [];

// ---- Abstracción: lectura de datos ----
async function preguntar(texto: string): Promise<string> {
    return new Promise((resolve) => {
        const rl = require("readline").createInterface({
            input: process.stdin,
            output: process.stdout,
        });
        rl.question(texto, (respuesta: string) => {
            rl.close();
            resolve(respuesta.trim());
        });
    });
}

// ---- Módulo: gestión de tareas ----
function agregarTarea(tarea: Tarea): void {
    Tareas.push(tarea);
}

function editarTarea(indice: number, cambios: Partial<Tarea>): void {
    const t = Tareas[indice];
    if (!t) return;
    Tareas[indice] = { ...t, ...cambios };
}

function filtrarTareas(estado: string): Tarea[] {
    return Tareas.filter(t => t.estado.toLowerCase() === estado.toLowerCase());
}

function buscarPorTitulo(palabra: string): Tarea[] {
    const clave = palabra.toLowerCase();
    return Tareas.filter(t => t.titulo.toLowerCase().includes(clave));
}

// ---- Módulo: vistas ----
async function mostrarLista(lista: Tarea[]): Promise<void> {
    console.clear();
    if (lista.length === 0) {
        console.log("No hay tareas para mostrar...");
        await preguntar("\nPresiona Enter para volver...");
        return;
    }

    lista.forEach((t, i) => console.log(`${i + 1}. ${t.titulo}`));

    const eleccion = parseInt(await preguntar("\nNúmero de tarea o 0 para volver: "));
    if (!isNaN(eleccion) && eleccion > 0 && eleccion <= lista.length) {
        await verDetalle(Tareas.indexOf(lista[eleccion - 1]));
    }
}

async function verDetalle(indice: number): Promise<void> {
    console.clear();
    const t = Tareas[indice];
    if (!t) return;

    console.log("Detalles de la tarea:\n");
    console.log(`Título: ${t.titulo}`);
    console.log(`Descripción: ${t.descripcion}`);
    console.log(`Estado: ${t.estado}`);
    console.log(`Dificultad: ${t.dificultad}`);
    console.log(`Vencimiento: ${t.vencimiento}`);
    console.log(`Fecha de creación: ${t.fechaCreacion}`);

    const opcion = (await preguntar("\nPresiona [E] para editar o [0] para volver: ")).toUpperCase();
    if (opcion === "E") await editarVista(indice);
}

async function editarVista(indice: number): Promise<void> {
    const t = Tareas[indice];
    if (!t) return;

    console.clear();
    console.log("Editando tarea: " + t.titulo + "\n");

    const nuevoTitulo = await preguntar(`Nuevo título (${t.titulo}): `);
    const nuevaDescripcion = await preguntar(`Nueva descripción (${t.descripcion}): `);
    const nuevoEstado = await preguntar(`Nuevo estado (${t.estado}): `);
    const nuevaDificultad = await preguntar(`Nueva dificultad (${t.dificultad}): `);
    const nuevoVencimiento = await preguntar(`Nueva fecha de vencimiento (${t.vencimiento}): `);

    editarTarea(indice, {
        titulo: nuevoTitulo || t.titulo,
        descripcion: nuevaDescripcion || t.descripcion,
        estado: nuevoEstado || t.estado,
        dificultad: nuevaDificultad || t.dificultad,
        vencimiento: nuevoVencimiento || t.vencimiento,
    });

    console.log("\nTarea actualizada!");
    await preguntar("Presiona Enter para volver...");
}

async function agregarVista(): Promise<void> {
    console.clear();
    console.log("=== Crear nueva tarea ===\n");

    const titulo = await preguntar("Título: ");
    const descripcion = await preguntar("Descripción: ");
    const estado = await preguntar("Estado (Pendiente/En Curso/Terminada/Cancelada): ");
    const dificultad = await preguntar("Dificultad (1/2/3): ");
    const vencimiento = await preguntar("Fecha de vencimiento: ");
    const fechaCreacion = new Date().toLocaleString();

    const nueva: Tarea = { titulo, descripcion, estado, dificultad, vencimiento, fechaCreacion };
    agregarTarea(nueva);

    console.log("\nTarea agregada correctamente!");
    await preguntar("Presiona Enter para volver...");
}

async function buscarVista(): Promise<void> {
    console.clear();
    const palabra = await preguntar("Ingrese el título a buscar: ");
    const resultados = buscarPorTitulo(palabra);

    if (resultados.length > 0) {
        console.log("\nTareas encontradas:\n");
        await mostrarLista(resultados);
    } else {
        console.log("No se encontró ninguna tarea con ese título...");
        await preguntar("\nPresiona Enter para volver...");
    }
}

async function verTareasMenu(): Promise<void> {
    let opc = 0;
    do {
        console.clear();
        console.log("=== Ver Tareas ===");
        console.log("[1] Todas");
        console.log("[2] Pendientes");
        console.log("[3] En Curso");
        console.log("[4] Terminadas");
        console.log("[5] Canceladas");
        console.log("[6] Volver");

        opc = parseInt(await preguntar("> "));
        switch (opc) {
            case 1: await mostrarLista(Tareas); break;
            case 2: await mostrarLista(filtrarTareas("Pendiente")); break;
            case 3: await mostrarLista(filtrarTareas("En Curso")); break;
            case 4: await mostrarLista(filtrarTareas("Terminada")); break;
            case 5: await mostrarLista(filtrarTareas("Cancelada")); break;
        }
    } while (opc !== 6);
}

// ---- Programa principal ----
async function main(): Promise<void> {
    let opcion = 0;
    do {
        console.clear();
        console.log("=== GESTOR DE TAREAS ===");
        console.log("[1] Ver tareas");
        console.log("[2] Buscar tarea");
        console.log("[3] Agregar tarea");
        console.log("[4] Salir");

        opcion = parseInt(await preguntar("Seleccione una opción: "));
        switch (opcion) {
            case 1: await verTareasMenu(); break;
            case 2: await buscarVista(); break;
            case 3: await agregarVista(); break;
        }
    } while (opcion !== 4);

    console.log("Hasta luego!");
}

// ---- Ejecución ----
main();
