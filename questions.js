globalThis.QUESTIONS = [


  // si ves esto no tienes ni idea de lo frustrante que fue esto de hacer xd
  // llegue como hasta la 47 y ya me mame le pedi a gpt el resto es que no podia mas ajajaa 

  {
    id: 1,
    difficulty: "Facil",
    score: 5,
    question: "¿Qué significa que un lenguaje sea de alto nivel?",
    options: [
      "Que se ejecuta directamente por el Dificilware",
      "Que es difícil de entender para los humanos",
      "Que se acerca al lenguaje humano y abstrae detalles del Dificilware",
      "Que solo se usa para inteligencia artificial"
    ],
    correct: 2,
    explanation: "Un lenguaje de alto nivel es más legible y cercano al lenguaje humano, ocultando detalles de bajo nivel como la gestión de memoria."
  },
  {
    id: 2,
    difficulty: "Facil",
    score: 5,
    question: "¿Qué estructura de control permite ejecutar código solo si se cumple una condición?",
    options: ["switch", "if", "for", "while"],
    correct: 1,
    explanation: "La sentencia if ejecuta un bloque de código solo si la condición especificada es verdadera."
  },
  {
    id: 3,
    difficulty: "Facil",
    score: 5,
    question: "¿Qué estructura de datos usa el principio LIFO (último en entrar, primero en salir)?",
    options: ["Cola", "Pila", "Árbol", "Mapa"],
    correct: 1,
    explanation: "Una pila (stack) utiliza el principio LIFO: el último elemento añadido es el primero en salir."
  },
  {
    id: 4,
    difficulty: "Facil",
    score: 5,
    question: "¿Qué significa la sigla IDE?",
    options: [
      "Internet Development Environment",
      "Integrated Development Environment",
      "Internal Debug Engine",
      "Input Device Emulator"
    ],
    correct: 1,
    explanation: "IDE significa Entorno de Desarrollo Integrado (Integrated Development Environment), que combina editor, compilador y depurador."
  },
  {
    id: 5,
    difficulty: "Facil",
    score: 5,
    question: "¿Qué es un algoritmo?",
    options: [
      "Un lenguaje de programación",
      "Una secuencia ordenada de pasos para resolver un problema",
      "Un error lógico en el código",
      "Una estructura de datos"
    ],
    correct: 1,
    explanation: "Un algoritmo es una secuencia finita y ordenada de pasos que resuelve un problema específico."
  },
  {
    id: 6,
    difficulty: "Facil",
    score: 5,
    question: "¿Qué tipo de error ocurre cuando el programa no compila?",
    options: ["Error lógico", "Error de sintaxis", "Error de ejecución", "Error de red"],
    correct: 1,
    explanation: "Los errores de sintaxis ocurren cuando el código no sigue las reglas del lenguaje y evita la compilación o interpretación."
  },
  {
    id: 7,
    difficulty: "Facil",
    score: 5,
    question: "¿Qué valor representa 'true' en la mayoría de lenguajes al evaluarse como número?",
    options: ["0", "1", "-1", "Ninguno"],
    correct: 1,
    explanation: "En muchos lenguajes, true equivale a 1 y false equivale a 0."
  },
  {
    id: 8,
    difficulty: "Facil",
    score: 5,
    question: "¿Qué tipo de variable puede almacenar varios valores bajo un mismo nombre?",
    options: ["Boolean", "Array", "String", "Float"],
    correct: 1,
    explanation: "Un array o lista permite almacenar múltiples valores en una sola variable, accediendo a ellos por índice."
  },
  {
    id: 9,
    difficulty: "Facil",
    score: 5,
    question: "¿Qué operador se usa para comparar igualdad en la mayoría de lenguajes?",
    options: ["=", "==", "===", "=>"],
    correct: 1,
    explanation: "En la mayoría de lenguajes, '==' se usa para comparar igualdad de valores, mientras '=' asigna valores."
  },
  {
    id: 10,
    difficulty: "Facil",
    score: 5,
    question: "¿Qué hace el operador '%' en programación?",
    options: ["Devuelve la raíz cuadrada", "Devuelve el módulo o residuo de una división", "Multiplica dos números", "Calcula porcentajes"],
    correct: 1,
    explanation: "El operador % devuelve el residuo o resto de una división entre dos números."
  },
  {
    id: 11,
    difficulty: "Facil",
    score: 5,
    question: "¿Qué palabra clave se usa para declarar una variable en JavaScript moderna?",
    options: ["var", "int", "let", "define"],
    correct: 2,
    explanation: "En JavaScript moderno, se usa 'let' o 'const' para declarar variables con alcance de bloque."
  },
  {
    id: 12,
    difficulty: "Facil",
    score: 5,
    question: "¿Qué tipo de dato devuelve la función typeof null en JavaScript?",
    options: ["null", "undefined", "object", "string"],
    correct: 2,
    explanation: "Por un comportamiento histórico, typeof null devuelve 'object'."
  },
  {
    id: 13,
    difficulty: "Facil",
    score: 5,
    question: "¿Qué método convierte un string en un número entero en JavaScript?",
    options: ["Number()", "parseInt()", "toInt()", "convert()"],
    correct: 1,
    explanation: "parseInt() convierte una cadena en un número entero si es posible."
  },
  {
    id: 14,
    difficulty: "Facil",
    score: 5,
    question: "¿Qué función imprime datos en la consola en JavaScript?",
    options: ["print()", "console.log()", "write()", "display()"],
    correct: 1,
    explanation: "console.log() muestra información o resultados en la consola del navegador."
  },
  {
    id: 15,
    difficulty: "Facil",
    score: 5,
    question: "¿Cuál es el resultado de '2' + 2 en JavaScript?",
    options: ["4", "22", "NaN", "Error"],
    correct: 1,
    explanation: "El operador + concatena cadenas, por lo que '2' + 2 devuelve '22'."
  },
  {
    id: 16,
    difficulty: "Facil",
    score: 5,
    question: "¿Qué palabra clave detiene un ciclo inmediatamente?",
    options: ["stop", "end", "break", "exit"],
    correct: 2,
    explanation: "La palabra clave 'break' termina la ejecución de un bucle o switch."
  },
  {
    id: 17,
    difficulty: "Facil",
    score: 5,
    question: "¿Qué valor devuelve una función si no tiene la palabra return?",
    options: ["0", "null", "undefined", "false"],
    correct: 2,
    explanation: "En JavaScript, las funciones sin return devuelven undefined por defecto."
  },
  {
    id: 18,
    difficulty: "Facil",
    score: 5,
    question: "¿Qué estructura se usa para manejar errores en JavaScript?",
    options: ["try-catch", "if-else", "switch", "throw-when"],
    correct: 0,
    explanation: "try-catch permite capturar y manejar errores durante la ejecución del código."
  },
  {
    id: 19,
    difficulty: "Facil",
    score: 5,
    question: "¿Qué tipo de valor almacena una variable booleana?",
    options: ["Texto", "Números", "Verdadero o falso", "Objetos"],
    correct: 2,
    explanation: "Las variables booleanas solo almacenan los valores true o false."
  },
  {
    id: 20,
    difficulty: "Facil",
    score: 5,
    question: "¿Cuál es el resultado de typeof NaN en JavaScript?",
    options: ["NaN", "undefined", "number", "object"],
    correct: 2,
    explanation: "Aunque NaN significa 'Not a Number', su tipo en JavaScript es 'number'."
  },
  {
    id: 21,
    difficulty: "Facil",
    score: 5,
    question: "¿Qué función imprime datos en Python?",
    options: ["echo()", "printf()", "print()", "display()"],
    correct: 2,
    explanation: "La función print() muestra información en la salida estándar."
  },
  {
    id: 22,
    difficulty: "Facil",
    score: 5,
    question: "¿Cómo se definen las funciones en Python?",
    options: ["func nombre()", "define nombre()", "function nombre()", "def nombre():"],
    correct: 3,
    explanation: "En Python se usa 'def nombre_funcion():' para definir una función."
  },
  {
    id: 23,
    difficulty: "Facil",
    score: 5,
    question: "¿Qué estructura itera sobre los elementos de una lista en Python?",
    options: ["for", "while", "switch", "repeat"],
    correct: 0,
    explanation: "En Python, el ciclo for se usa para recorrer elementos de secuencias como listas o strings."
  },
  {
    id: 24,
    difficulty: "Facil",
    score: 5,
    question: "¿Qué tipo de estructura es un diccionario en Python?",
    options: ["Lista ordenada", "Conjunto de pares clave-valor", "Tupla", "Cola"],
    correct: 1,
    explanation: "Los diccionarios almacenan datos en pares clave-valor, sin un orden fijo."
  },
  {
    id: 25,
    difficulty: "Facil",
    score: 5,
    question: "¿Qué devuelve len([10, 20, 30]) en Python?",
    options: ["2", "3", "4", "Error"],
    correct: 1,
    explanation: "len() devuelve la cantidad de elementos de una lista, que en este caso es 3."
  },
  {
    id: 26,
    difficulty: "Facil",
    score: 5,
    question: "¿Qué palabra clave se usa para salir de un bucle en Python?",
    options: ["exit", "stop", "break", "continue"],
    correct: 2,
    explanation: "break detiene completamente la ejecución del bucle actual."
  },
  {
    id: 27,
    difficulty: "Facil",
    score: 5,
    question: "¿Qué tipo de dato devuelve input() en Python?",
    options: ["int", "float", "string", "bool"],
    correct: 2,
    explanation: "input() siempre devuelve los datos como string, incluso si se ingresan números."
  },
  {
    id: 28,
    difficulty: "Facil",
    score: 5,
    question: "¿Qué símbolo se usa para comentarios en Python?",
    options: ["//", "#", "--", "/* */"],
    correct: 1,
    explanation: "En Python, los comentarios comienzan con #."
  },
  {
    id: 29,
    difficulty: "Facil",
    score: 5,
    question: "¿Cómo se crean listas vacías en Python?",
    options: ["list()", "[]", "{}", "()"],
    correct: 1,
    explanation: "Las listas vacías pueden declararse con list() o con []."
  },
  {
    id: 30,
    difficulty: "Facil",
    score: 5,
    question: "¿Cuál es el resultado de 5 // 2 en Python?",
    options: ["2.5", "3", "2", "Error"],
    correct: 2,
    explanation: "El operador // realiza una división entera, devolviendo 2 en este caso."
  },
  {
    id: 31,
    difficulty: "Facil",
    score: 5,
    question: "¿Qué es un bucle infinito?",
    options: [
      "Un ciclo que nunca termina por falta de condición de salida",
      "Un ciclo que termina después de 10 iteraciones",
      "Un error del compilador",
      "Un ciclo que se ejecuta solo una vez"
    ],
    correct: 0,
    explanation: "Un bucle infinito no tiene una condición que lo haga detenerse, ejecutándose sin fin."
  },
  {
    id: 32,
    difficulty: "Facil",
    score: 5,
    question: "¿Qué tipo de lenguaje es SQL?",
    options: [
      "Lenguaje de programación orientado a objetos",
      "Lenguaje de consulta estructurado para bases de datos",
      "Lenguaje de programación funcional",
      "Lenguaje de scripting"
    ],
    correct: 1,
    explanation: "SQL (Structured Query Language) se usa para gestionar y consultar bases de datos relacionales."
  },
  {
    id: 33,
    difficulty: "Facil",
    score: 5,
    question: "¿Qué significa HTML?",
    options: [
      "HyperText Markup Language",
      "Hyper Transfer Machine Language",
      "High Text Management Language",
      "HyperType Main Logic"
    ],
    correct: 0,
    explanation: "HTML significa HyperText Markup Language, usado para estructurar el contenido web."
  },
  {
    id: 34,
    difficulty: "Facil",
    score: 5,
    question: "¿Qué etiqueta HTML se usa para insertar un enlace?",
    options: ["<link>", "<a>", "<href>", "<url>"],
    correct: 1,
    explanation: "La etiqueta <a> se usa para enlaces, con el atributo href para especificar la dirección."
  },
  {
    id: 35,
    difficulty: "Facil",
    score: 5,
    question: "¿Qué propiedad CSS cambia el color del texto?",
    options: ["background-color", "color", "font-style", "text-color"],
    correct: 1,
    explanation: "La propiedad CSS 'color' cambia el color del texto de un elemento."
  },
  {
    id: 36,
    difficulty: "Facil",
    score: 5,
    question: "¿Qué significa que una variable sea global?",
    options: [
      "Solo es accesible dentro de una función",
      "Es accesible desde cualquier parte del programa",
      "Es temporal",
      "Es de solo lectura"
    ],
    correct: 1,
    explanation: "Una variable global puede ser accedida desde cualquier parte del programa."
  },
  {
    id: 37,
    difficulty: "Facil",
    score: 5,
    question: "¿Qué comando de consola compila un archivo Java?",
    options: ["java", "javac", "compile", "run"],
    correct: 1,
    explanation: "El comando 'javac' compila el código fuente de Java, generando archivos .class."
  },
  {
    id: 38,
    difficulty: "Facil",
    score: 5,
    question: "¿Qué tipo de lenguaje es Java?",
    options: [
      "Compilado e interpretado",
      "Solo interpretado",
      "Solo compilado",
      "De bajo nivel"
    ],
    correct: 0,
    explanation: "Java es compilado a bytecode y luego interpretado por la JVM, por eso se considera híbrido."
  },
  {
    id: 39,
    difficulty: "Facil",
    score: 5,
    question: "¿Qué tipo de programa traduce código fuente línea por línea?",
    options: ["Compilador", "Intérprete", "Depurador", "Editor"],
    correct: 1,
    explanation: "Un intérprete traduce y ejecuta el código fuente línea a línea, a diferencia del compilador."
  },
  {
    id: 40,
    difficulty: "Facil",
    score: 5,
    question: "¿Qué es un bug en programación?",
    options: [
      "Una característica especial del programa",
      "Un error o comportamiento inesperado del software",
      "Un tipo de variable",
      "Un programa auxiliar"
    ],
    correct: 1,
    explanation: "Un bug es un error que causa un comportamiento incorrecto o inesperado en el programa."
  },
  {
    id: 41,
    difficulty: "Medio",
    score: 10,
    question: "¿Cuál es la complejidad promedio de búsqueda en una tabla hash?",
    options: ["O(1)", "O(n)", "O(log n)", "O(n log n)"],
    correct: 0,
    explanation: "En promedio, la búsqueda en una tabla hash es O(1), aunque en el peor caso puede ser O(n)."
  },
  {
    id: 42,
    difficulty: "Medio",
    score: 10,
    question: "¿Qué tipo de estructura se usa para implementar una cola de impresión?",
    options: ["Pila", "Lista enlazada", "Cola", "Árbol binario"],
    correct: 2,
    explanation: "Una cola (queue) sigue el principio FIFO, ideal para gestionar procesos por orden de llegada como en una impresora."
  },
  {
    id: 43,
    difficulty: "Medio",
    score: 10,
    question: "¿Qué estructura es más eficiente para verificar si un elemento existe?",
    options: ["Lista", "Árbol binario", "HashSet", "Cola"],
    correct: 2,
    explanation: "Un HashSet usa una tabla hash interna que permite verificar existencia en O(1) promedio."
  },
  {
    id: 44,
    difficulty: "Medio",
    score: 10,
    question: "¿Qué estructura se usa comúnmente para implementar un grafo?",
    options: ["Lista de adyacencia", "Pila", "Cola", "Matriz de búsqueda"],
    correct: 0,
    explanation: "Los grafos suelen representarse con listas o matrices de adyacencia para mapear conexiones entre nodos."
  },
  {
    id: 45,
    difficulty: "Medio",
    score: 10,
    question: "¿Qué ventaja tiene una lista doblemente enlazada sobre una simple?",
    options: ["Permite inserciones más rápidas", "Permite recorrer en ambas direcciones", "Usa menos memoria", "No tiene ventajas"],
    correct: 1,
    explanation: "Una lista doblemente enlazada permite recorrer tanto hacia adelante como hacia atrás."
  },
  {
    id: 46,
    difficulty: "Medio",
    score: 10,
    question: "¿Qué principio de la POO permite usar una misma interfaz para distintos tipos de objetos?",
    options: ["Abstracción", "Encapsulamiento", "Polimorfismo", "Herencia"],
    correct: 2,
    explanation: "El polimorfismo permite que una misma función actúe de forma diferente según el tipo de objeto."
  },
  {
    id: 47,
    difficulty: "Medio",
    score: 10,
    question: "¿Qué describe mejor el concepto de herencia en POO?",
    options: ["Duplicar código entre clases", "Crear clases a partir de otras", "Agrupar funciones", "Ejecutar varios hilos"],
    correct: 1,
    explanation: "La herencia permite crear clases basadas en otras existentes, reutilizando y extendiendo su funcionalidad."
  },
  {
    id: 48,
    difficulty: "Medio",
    score: 10,
    question: "¿Qué principio busca ocultar los detalles internos de una clase?",
    options: ["Herencia", "Abstracción", "Polimorfismo", "Encapsulamiento"],
    correct: 3,
    explanation: "El encapsulamiento protege los datos de acceso externo directo, permitiendo control mediante métodos."
  },
  {
    id: 49,
    difficulty: "Medio",
    score: 10,
    question: "¿Qué es una clase abstracta?",
    options: ["Una clase sin métodos", "Una clase que no se puede instanciar", "Una clase final", "Una clase sin atributos"],
    correct: 1,
    explanation: "Las clases abstractas no pueden ser instanciadas directamente; sirven como base para otras clases."
  },
  {
    id: 50,
    difficulty: "Medio",
    score: 10,
    question: "¿Qué relación expresa mejor la herencia?",
    options: ["Tiene un", "Es un", "Usa un", "Conoce un"],
    correct: 1,
    explanation: "La herencia se asocia con la relación 'es un' (por ejemplo, un Perro es un Animal)."
  },
  {
    id: 51,
    difficulty: "Medio",
    score: 10,
    question: "¿Qué comando SQL se usa para actualizar registros existentes?",
    options: ["INSERT", "UPDATE", "ALTER", "CHANGE"],
    correct: 1,
    explanation: "UPDATE permite modificar los valores de columnas existentes en registros de una tabla."
  },
  {
    id: 52,
    difficulty: "Medio",
    score: 10,
    question: "¿Qué significa una clave foránea en SQL?",
    options: ["Identifica de forma única una fila", "Conecta una tabla con otra", "Guarda datos duplicados", "Define un índice"],
    correct: 1,
    explanation: "Una clave foránea crea una relación entre tablas asegurando la integridad referencial."
  },
  {
    id: 53,
    difficulty: "Medio",
    score: 10,
    question: "¿Qué tipo de JOIN devuelve solo los registros que tienen coincidencia en ambas tablas?",
    options: ["LEFT JOIN", "RIGHT JOIN", "INNER JOIN", "FULL JOIN"],
    correct: 2,
    explanation: "INNER JOIN devuelve solo los registros que cumplen la condición en ambas tablas."
  },
  {
    id: 54,
    difficulty: "Medio",
    score: 10,
    question: "¿Qué comando elimina una tabla completa de la base de datos?",
    options: ["DELETE", "REMOVE", "DROP", "TRUNCATE"],
    correct: 2,
    explanation: "DROP elimina completamente la tabla y su estructura, a diferencia de DELETE que solo borra datos."
  },
  {
    id: 55,
    difficulty: "Medio",
    score: 10,
    question: "¿Cuál es la diferencia entre DELETE y TRUNCATE?",
    options: ["Ninguna", "TRUNCATE es más rápido y no usa WHERE", "DELETE borra estructura", "TRUNCATE usa índices"],
    correct: 1,
    explanation: "TRUNCATE elimina todos los registros sin usar condiciones y es más rápido; DELETE permite filtrar con WHERE."
  },
  {
    id: 56,
    difficulty: "Medio",
    score: 10,
    question: "¿Qué palabra clave en JavaScript detiene un bucle inmediatamente?",
    options: ["continue", "stop", "exit", "break"],
    correct: 3,
    explanation: "La instrucción break detiene la ejecución del bucle en curso inmediatamente."
  },
  {
    id: 57,
    difficulty: "Medio",
    score: 10,
    question: "¿Qué método se usa para recorrer todos los elementos de un array?",
    options: ["map()", "indexOf()", "push()", "slice()"],
    correct: 0,
    explanation: "El método map() recorre todos los elementos y devuelve un nuevo arreglo con los resultados."
  },
  {
    id: 58,
    difficulty: "Medio",
    score: 10,
    question: "¿Qué devuelve typeof null en JavaScript?",
    options: ["'null'", "'undefined'", "'object'", "'number'"],
    correct: 2,
    explanation: "Por una peculiaridad histórica, typeof null devuelve 'object'."
  },
  {
    id: 59,
    difficulty: "Medio",
    score: 10,
    question: "¿Qué hace el método JSON.stringify()?",
    options: ["Convierte un objeto en texto JSON", "Convierte texto a objeto", "Comprime datos", "Filtra propiedades"],
    correct: 0,
    explanation: "JSON.stringify() convierte un objeto JavaScript en una cadena JSON."
  },
  {
    id: 60,
    difficulty: "Medio",
    score: 10,
    question: "¿Qué propiedad de CSS cambia el tamaño del texto?",
    options: ["font-style", "font-weight", "font-size", "text-align"],
    correct: 2,
    explanation: "font-size controla el tamaño de la tipografía en CSS."
  },
  {
    id: 61,
    difficulty: "Medio",
    score: 10,
    question: "¿Qué tipo de estructura usa Python para almacenar pares clave-valor?",
    options: ["Lista", "Tupla", "Diccionario", "Set"],
    correct: 2,
    explanation: "Un diccionario en Python almacena datos en pares clave-valor y permite búsquedas rápidas."
  },
  {
    id: 62,
    difficulty: "Medio",
    score: 10,
    question: "¿Qué operador se usa para comprobar si un elemento pertenece a una lista?",
    options: ["==", "is", "in", "has"],
    correct: 2,
    explanation: "El operador 'in' se usa para comprobar la pertenencia de un elemento a una lista, set o string."
  },
  {
    id: 63,
    difficulty: "Medio",
    score: 10,
    question: "¿Qué función se usa para obtener la longitud de una lista en Python?",
    options: ["count()", "len()", "size()", "length()"],
    correct: 1,
    explanation: "La función len() devuelve la longitud de listas, strings y otros iterables."
  },
  {
    id: 64,
    difficulty: "Medio",
    score: 10,
    question: "¿Cómo se define una función en Python?",
    options: ["func()", "define()", "function()", "def()"],
    correct: 3,
    explanation: "Las funciones en Python se declaran con la palabra clave 'def'."
  },
  {
    id: 65,
    difficulty: "Medio",
    score: 10,
    question: "¿Qué imprime el código: print(2 ** 3)?",
    options: ["5", "6", "8", "9"],
    correct: 2,
    explanation: "El operador ** eleva un número a una potencia; 2 ** 3 es 8."
  },
  {
    id: 66,
    difficulty: "Medio",
    score: 10,
    question: "¿Cuál es la complejidad de un algoritmo de búsqueda binaria?",
    options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"],
    correct: 1,
    explanation: "La búsqueda binaria divide el conjunto a la mitad en cada paso, logrando una complejidad O(log n)."
  },
  {
    id: 67,
    difficulty: "Medio",
    score: 10,
    question: "¿Qué tipo de algoritmo es el ordenamiento por burbuja?",
    options: ["Divide y vencerás", "Greedy", "Comparativo", "Recursivo"],
    correct: 2,
    explanation: "El ordenamiento por burbuja compara pares adyacentes y los intercambia, por eso se considera comparativo."
  },
  {
    id: 68,
    difficulty: "Medio",
    score: 10,
    question: "¿Qué técnica usa el algoritmo merge sort?",
    options: ["Programación dinámica", "Divide y vencerás", "Greedy", "Backtracking"],
    correct: 1,
    explanation: "Merge sort divide el conjunto en mitades, las ordena recursivamente y luego las combina."
  },
  {
    id: 69,
    difficulty: "Medio",
    score: 10,
    question: "¿Qué hace una búsqueda en anchura (BFS) en un grafo?",
    options: ["Explora por profundidad", "Explora todos los vecinos antes de avanzar", "Usa recursión", "Ordena los nodos"],
    correct: 1,
    explanation: "BFS recorre todos los nodos vecinos antes de pasar al siguiente nivel de profundidad."
  },
  {
    id: 70,
    difficulty: "Medio",
    score: 10,
    question: "¿Qué estructura se usa comúnmente para implementar BFS?",
    options: ["Pila", "Cola", "Árbol", "Lista enlazada"],
    correct: 1,
    explanation: "BFS usa una cola para recorrer los nodos por niveles en un grafo o árbol."
  },
  {
    id: 71,
    difficulty: "Medio",
    score: 10,
    question: "¿Qué comando de Git se usa para enviar cambios al repositorio remoto?",
    options: ["git push", "git commit", "git add", "git pull"],
    correct: 0,
    explanation: "git push envía los commits locales al repositorio remoto."
  },
  {
    id: 72,
    difficulty: "Medio",
    score: 10,
    question: "¿Qué hace 'git clone'?",
    options: ["Crea un nuevo repositorio", "Descarga un repositorio remoto", "Guarda los cambios", "Actualiza ramas"],
    correct: 1,
    explanation: "git clone descarga todo un repositorio remoto a tu máquina local."
  },
  {
    id: 73,
    difficulty: "Medio",
    score: 10,
    question: "¿Qué significa DRY en programación?",
    options: ["Don't Repeat Yourself", "Do Run Yearly", "Debug Right Yield", "Deploy Rapid Year"],
    correct: 0,
    explanation: "DRY promueve no duplicar código, sino reutilizarlo mediante funciones o módulos."
  },
  {
    id: 74,
    difficulty: "Medio",
    score: 10,
    question: "¿Qué es la refactorización?",
    options: ["Cambiar nombres de variables", "Mejorar el código sin cambiar su funcionalidad", "Eliminar errores", "Actualizar librerías"],
    correct: 1,
    explanation: "Refactorizar significa reescribir o mejorar código existente sin alterar su comportamiento."
  },
  {
    id: 75,
    difficulty: "Medio",
    score: 10,
    question: "¿Qué herramienta se usa para automatizar pruebas de unidad en Java?",
    options: ["JUnit", "Mocha", "PyTest", "Selenium"],
    correct: 0,
    explanation: "JUnit es el framework más usado para pruebas unitarias en Java."
  },
  {
    id: 76,
    difficulty: "Dificil",
    score: 15,
    question: "¿Cuál es la complejidad temporal del algoritmo quicksort en el peor caso?",
    options: ["O(n log n)", "O(n²)", "O(log n)", "O(n)"],
    correct: 1,
    explanation: "Aunque quicksort tiene un promedio de O(n log n), en el peor caso (listas casi ordenadas) su rendimiento cae a O(n²)."
  },
  {
    id: 77,
    difficulty: "Dificil",
    score: 15,
    question: "¿Qué estructura de datos usa Dijkstra para encontrar caminos mínimos?",
    options: ["Pila", "Cola de prioridad", "Lista enlazada", "HashMap"],
    correct: 1,
    explanation: "Dijkstra utiliza una cola de prioridad para seleccionar el siguiente nodo con menor distancia conocida."
  },
  {
    id: 78,
    difficulty: "Dificil",
    score: 15,
    question: "¿Qué técnica usa el algoritmo de Floyd-Warshall?",
    options: ["Divide y vencerás", "Programación dinámica", "Greedy", "Backtracking"],
    correct: 1,
    explanation: "Floyd-Warshall utiliza programación dinámica para calcular todos los caminos mínimos entre pares de nodos."
  },
  {
    id: 79,
    difficulty: "Dificil",
    score: 15,
    question: "¿Cuál es la complejidad espacial de un algoritmo que usa recursión con profundidad n?",
    options: ["O(1)", "O(n)", "O(n²)", "O(log n)"],
    correct: 1,
    explanation: "Cada llamada recursiva ocupa un marco en la pila de ejecución, resultando en un uso de memoria O(n)."
  },
  {
    id: 80,
    difficulty: "Dificil",
    score: 15,
    question: "¿Qué tipo de problema resuelve el algoritmo A*?",
    options: ["Ordenamiento", "Optimización de rutas", "Búsqueda de texto", "Cifrado"],
    correct: 1,
    explanation: "A* es un algoritmo heurístico para encontrar rutas óptimas en grafos, combinando búsqueda uniforme y heurísticas."
  },
  {
    id: 81,
    difficulty: "Dificil",
    score: 15,
    question: "¿Qué es una condición de carrera?",
    options: ["Error de compilación", "Cuando dos hilos acceden simultáneamente a un recurso compartido", "Optimización del CPU", "Una técnica de sincronización"],
    correct: 1,
    explanation: "Una condición de carrera ocurre cuando múltiples hilos acceden y modifican un mismo recurso sin control adecuado."
  },
  {
    id: 82,
    difficulty: "Dificil",
    score: 15,
    question: "¿Qué herramienta evita las condiciones de carrera?",
    options: ["Mutex", "Array", "Pipeline", "Thread pool"],
    correct: 0,
    explanation: "Un mutex (exclusión mutua) permite que solo un hilo a la vez acceda a una sección crítica."
  },
  {
    id: 83,
    difficulty: "Dificil",
    score: 15,
    question: "¿Qué es el 'deadlock' en sistemas concurrentes?",
    options: ["Una falla de Dificilware", "Una espera circular entre procesos", "Un error de memoria", "Una condición segura"],
    correct: 1,
    explanation: "Un deadlock ocurre cuando dos o más procesos esperan recursos bloqueados entre sí, impidiendo el progreso."
  },
  {
    id: 84,
    difficulty: "Dificil",
    score: 15,
    question: "¿Qué modelo de arquitectura sigue REST?",
    options: ["Orientado a eventos", "Cliente-servidor sin estado", "Peer-to-peer", "Pipeline"],
    correct: 1,
    explanation: "REST se basa en el modelo cliente-servidor sin estado, usando HTTP y recursos identificados por URLs."
  },
  {
    id: 85,
    difficulty: "Dificil",
    score: 15,
    question: "¿Cuál es el propósito de un balanceador de carga?",
    options: ["Reducir la latencia de disco", "Distribuir tráfico entre servidores", "Optimizar SQL", "Dividir la RAM"],
    correct: 1,
    explanation: "Un balanceador distribuye el tráfico entre múltiples servidores para mejorar rendimiento y disponibilidad."
  },
  {
    id: 86,
    difficulty: "Dificil",
    score: 15,
    question: "¿Qué es el cifrado simétrico?",
    options: ["Usa claves diferentes para cifrar y descifrar", "Usa la misma clave para ambas operaciones", "No usa clave", "Solo cifra texto plano"],
    correct: 1,
    explanation: "El cifrado simétrico utiliza la misma clave para cifrar y descifrar la información."
  },
  {
    id: 87,
    difficulty: "Dificil",
    score: 15,
    question: "¿Qué protocolo se usa para comunicación segura en la web?",
    options: ["HTTP", "FTP", "SSH", "HTTPS"],
    correct: 3,
    explanation: "HTTPS combina HTTP con TLS/SSL para garantizar la transmisión cifrada y segura de los datos."
  },
  {
    id: 88,
    difficulty: "Dificil",
    score: 15,
    question: "¿Qué hace un firewall?",
    options: ["Cifra datos", "Filtra tráfico de red según reglas", "Acelera la conexión", "Administra dominios"],
    correct: 1,
    explanation: "Un firewall controla el tráfico de red, permitiendo o bloqueando conexiones según reglas de seguridad."
  },
  {
    id: 89,
    difficulty: "Dificil",
    score: 15,
    question: "¿Qué ataque explota la inyección de código en formularios web?",
    options: ["DDoS", "SQL Injection", "Phishing", "XSS"],
    correct: 1,
    explanation: "La inyección SQL ocurre cuando se insertan comandos SQL maliciosos en entradas no validadas."
  },
  {
    id: 90,
    difficulty: "Dificil",
    score: 15,
    question: "¿Qué es un token JWT?",
    options: ["Una cookie", "Un identificador de sesión", "Un estándar para autenticación basada en JSON", "Un método de cifrado de archivos"],
    correct: 2,
    explanation: "JWT (JSON Web Token) se usa para autenticar usuarios de forma segura entre cliente y servidor."
  },
  {
    id: 91,
    difficulty: "Dificil",
    score: 15,
    question: "¿Qué algoritmo de IA usa retropropagación?",
    options: ["Árboles de decisión", "Redes neuronales", "K-Means", "Búsqueda A*"],
    correct: 1,
    explanation: "La retropropagación ajusta los pesos en redes neuronales según el error obtenido en las salidas."
  },
  {
    id: 92,
    difficulty: "Dificil",
    score: 15,
    question: "¿Qué significa 'overfitting' en aprendizaje automático?",
    options: ["El modelo se entrena muy rápido", "El modelo memoriza los datos de entrenamiento", "El modelo generaliza bien", "No converge"],
    correct: 1,
    explanation: "El overfitting ocurre cuando el modelo se ajusta demasiado a los datos de entrenamiento y falla al generalizar."
  },
  {
    id: 93,
    difficulty: "Dificil",
    score: 15,
    question: "¿Qué técnica se usa para evitar overfitting?",
    options: ["Más capas ocultas", "Regularización", "Aprendizaje sin supervisión", "Más iteraciones"],
    correct: 1,
    explanation: "La regularización agrega penalizaciones al modelo para evitar que se ajuste demasiado a los datos."
  },
  {
    id: 94,
    difficulty: "Dificil",
    score: 15,
    question: "¿Qué métrica mide la precisión en clasificación binaria?",
    options: ["MSE", "Accuracy", "Entropy", "Recall"],
    correct: 1,
    explanation: "Accuracy mide el porcentaje de predicciones correctas sobre el total."
  },
  {
    id: 95,
    difficulty: "Dificil",
    score: 15,
    question: "¿Qué algoritmo se usa comúnmente para agrupar datos?",
    options: ["K-Means", "Dijkstra", "A*", "DFS"],
    correct: 0,
    explanation: "K-Means agrupa datos similares en clusters basándose en la distancia entre puntos."
  },
  {
    id: 96,
    difficulty: "Dificil",
    score: 15,
    question: "¿Qué patrón de diseño garantiza una sola instancia de una clase?",
    options: ["Factory", "Singleton", "Observer", "Adapter"],
    correct: 1,
    explanation: "El patrón Singleton asegura que solo exista una instancia global de una clase durante la ejecución."
  },
  {
    id: 97,
    difficulty: "Dificil",
    score: 15,
    question: "¿Qué patrón permite desacoplar emisores y receptores de eventos?",
    options: ["Observer", "Builder", "Strategy", "Decorator"],
    correct: 0,
    explanation: "Observer notifica automáticamente a los suscriptores cuando el estado del objeto observado cambia."
  },
  {
    id: 98,
    difficulty: "Dificil",
    score: 15,
    question: "¿Qué patrón se usa para crear objetos complejos paso a paso?",
    options: ["Decorator", "Builder", "Prototype", "Adapter"],
    correct: 1,
    explanation: "El patrón Builder separa la construcción de un objeto de su representación final."
  },
  {
    id: 99,
    difficulty: "Dificil",
    score: 15,
    question: "¿Qué patrón convierte una interfaz en otra que el cliente espera?",
    options: ["Adapter", "Proxy", "Factory", "Observer"],
    correct: 0,
    explanation: "Adapter permite que dos clases incompatibles trabajen juntas adaptando una interfaz a otra."
  },
  {
    id: 100,
    difficulty: "Dificil",
    score: 15,
    question: "¿Qué patrón se usa para añadir comportamiento dinámico a un objeto sin modificar su código?",
    options: ["Strategy", "Decorator", "Adapter", "Prototype"],
    correct: 1,
    explanation: "Decorator añade funcionalidades adicionales a objetos en tiempo de ejecución sin alterar su estructura original."
  },
  {
    id: 101,
    difficulty: "Dificil",
    score: 15,
    question: "¿Qué paradigma combina programación orientada a objetos y funcional?",
    options: ["Imperativo", "Multiparadigma", "Procedimental", "Estructurado"],
    correct: 1,
    explanation: "Multiparadigma combina distintos enfoques (como POO y funcional) para aprovechar las ventajas de ambos."
  }
];