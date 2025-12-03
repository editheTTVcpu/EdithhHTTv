import React, { useState } from 'react';
import Hero from './components/Hero';
import UnitSection from './components/UnitSection';

const unit1Content = `
<h3>1.1 Modelos de Arquitectura</h3>
<h4>a) Arquitecturas Clásicas</h4>
<ul>
  <li>Un solo procesador ejecuta instrucciones de forma secuencial.</li>
  <li>Ejemplos: Von Neumann, ENIAC, IBM 701.</li>
  <li><strong>Ventaja:</strong> Simples.</li>
  <li><strong>Desventaja:</strong> No hay paralelismo → lentas.</li>
</ul>

<h4>b) Arquitecturas Segmentadas (Pipeline)</h4>
<ul>
  <li>Las instrucciones se dividen en etapas y se ejecutan superpuestas.</li>
  <li>Ejemplo: procesadores RISC, ARM, Intel, AMD.</li>
  <li><strong>Ventaja:</strong> Más velocidad.</li>
  <li><strong>Desventaja:</strong> Atascos (hazards).</li>
</ul>

<h4>c) Arquitecturas Multiprocesamiento</h4>
<ul>
  <li>Varios procesadores o núcleos trabajando en paralelo.</li>
  <li>Tipos: SMP, MPP.</li>
  <li>Usadas en PCs modernas y supercomputadoras.</li>
  <li><strong>Ventaja:</strong> Mucho rendimiento.</li>
  <li><strong>Desventaja:</strong> Programación compleja.</li>
</ul>

<h3>1.2 Unidad Central de Procesamiento (CPU)</h3>
<p>Es el componente que <strong>ejecuta instrucciones</strong>, <strong>procesa datos</strong> y controla los demás elementos.</p>

<h4>Componentes principales</h4>
<ul>
  <li><strong>ALU:</strong> Realiza cálculos y operaciones lógicas.</li>
  <li><strong>Registros:</strong> Guardan datos temporales para la CPU.</li>
  <li><strong>Unidad de Control (implícita):</strong> Coordina las operaciones internas.</li>
</ul>

<h3>Buses del Sistema</h3>
<p>Conjunto de líneas que comunican los componentes del computador.</p>

<h4>Tipos:</h4>
<ul>
  <li><strong>Bus de datos:</strong> Transporta datos.</li>
  <li><strong>Bus de direcciones:</strong> Indica en qué dirección de memoria se leerá/escribirá.</li>
  <li><strong>Bus de control:</strong> Coordina señales (lectura, escritura, interrupciones).</li>
</ul>

<h4>Según conexión:</h4>
<ul>
  <li>Paralelo (varios bits a la vez, ej. IDE).</li>
  <li>Serial (bit a bit, muy rápido: USB, SATA, PCIe).</li>
</ul>

<h4>Según ubicación:</h4>
<ul>
  <li>Interno (CPU–RAM).</li>
  <li>Externo (periféricos: PCIe, USB, SATA).</li>
</ul>

<h3>1.2 Memoria Principal (RAM)</h3>
<p>Guarda datos temporales de programas en uso. Es <strong>volátil</strong> y <strong>muy rápida</strong>.</p>

<h4>Memoria Caché</h4>
<p>Más rápida que la RAM, muy cerca del procesador. Niveles: <strong>L1, L2, L3</strong>. Guarda datos usados con frecuencia para acelerar el acceso.</p>

<h3>Tarjeta Madre A7V8X (Ejemplo)</h3>
<ul>
  <li>Usa sockets antiguos (Intel o AMD).</li>
  <li>Puertos: PCI, AGP, IDE, USB 2.0.</li>
  <li>Memoria: DDR.</li>
  <li>Conector de energía ATX de 20 pines + ATX12V.</li>
</ul>

<h3>Gabinete</h3>
<p>Ejemplo: COMPAQ Presario. Bahías: 3.5" para disco duro, 5.25" para lectora. Puertos frontales: USB 2.0, audio.</p>

<h3>Fuente de Poder</h3>
<p>Formato ATX. Conectores: 20 pines, 4 pines CPU, Molex, FDD. Voltajes: +3.3V, +5V, +12V.</p>

<h3>1.2.3 – Sistemas de Entrada y Salida</h3>
<p>Permiten comunicación entre el usuario/dispositivos y la computadora.</p>

<h4>Dispositivos de Entrada:</h4>
<p>Teclado, ratón, escáner, micrófono.</p>

<h4>Dispositivos de Salida:</h4>
<p>Monitor, impresora, bocinas.</p>

<h4>Dispositivos Mixtos:</h4>
<p>Pantallas táctiles, memorias USB.</p>

<h4>Métodos de E/S</h4>
<h5>1. E/S Programada (Polling)</h5>
<p>La CPU revisa constantemente si el dispositivo está listo. Muy ineficiente porque la CPU “pierde tiempo”.</p>

<h5>2. E/S por Interrupciones</h5>
<p>El periférico avisa a la CPU cuando necesita atención. La CPU detiene el programa, atiende la interrupción y vuelve. <strong>Más eficiente</strong> que la programada.</p>

<h5>3. DMA (Acceso Directo a Memoria)</h5>
<p>El periférico envía datos directo a la RAM sin usar la CPU. Aumenta el rendimiento del sistema.</p>

<h3>Canales y Procesadores de E/S</h3>
<ul>
  <li><strong>Canales:</strong> caminos dedicados para comunicar CPU ↔ dispositivos.</li>
  <li><strong>Procesadores de E/S:</strong> procesadores auxiliares que gestionan la E/S para liberar a la CPU.</li>
</ul>

<h3>1.2.4 Buses (Estructura y Jerarquía)</h3>
<p>Los computadoras usan varios buses organizados en niveles:</p>

<h4>Jerarquía:</h4>
<ol>
  <li><strong>Buses de alto rendimiento:</strong> cerca del CPU.</li>
  <li><strong>Bus del sistema:</strong> conexión principal.</li>
  <li><strong>Buses de expansión:</strong> PCIe, USB, SATA.</li>
</ol>
<p>Permite evitar cuellos de botella y mejorar el desempeño general.</p>
`;

const unit2Content = `
<h3>2.1 Organización del procesador</h3>
<p>El <strong>CPU</strong> es el cerebro del sistema: interpreta datos y ejecuta instrucciones mediante operaciones lógicas y aritméticas.</p>

<h4>Componentes principales:</h4>
<ul>
  <li><strong>ALU (Unidad Aritmética Lógica):</strong> Realiza operaciones aritméticas (suma, resta) y lógicas (AND, OR, NOT, XOR), además de desplazamientos de bits.</li>
</ul>

<h4>Registros esenciales:</h4>
<ul>
  <li><strong>PC (Contador de Programa):</strong> Dirección de la siguiente instrucción.</li>
  <li><strong>IR (Registro de Instrucción):</strong> Almacena la instrucción actual.</li>
  <li><strong>ID (Decodificador):</strong> Interpreta la instrucción.</li>
  <li><strong>Reloj:</strong> Marca el ritmo del CPU.</li>
</ul>

<ul>
  <li><strong>Unidad de Control:</strong> Busca, decodifica y ejecuta instrucciones coordinando las señales internas.</li>
</ul>

<h4>Interconexión interna:</h4>
<p>Buses internos del CPU:</p>
<ul>
  <li><strong>Datos:</strong> mueve valores.</li>
  <li><strong>Direcciones:</strong> indica origen/destino.</li>
  <li><strong>Control:</strong> sincroniza operaciones.</li>
</ul>

<h3>2.2 Estructura de Registros</h3>
<p>Los registros son memorias ultrarrápidas dentro del CPU.</p>

<h4>2.2.1 Registros visibles</h4>
<p>Usados por el programador:</p>
<ul>
  <li><strong>Registros de datos:</strong> almacenan valores.</li>
  <li><strong>Registros de segmento:</strong> apuntan a bases de segmentos de memoria.</li>
  <li><strong>Registros de índice:</strong> usados para direccionamiento indexado.</li>
  <li><strong>Stack Pointer (SP):</strong> apunta a la cima de la pila.</li>
  <li><strong>Flags:</strong> indicadores del resultado (cero, signo, acarreo, desbordamiento).</li>
</ul>

<h4>2.2.2 Registros de control</h4>
<p>Solo visibles al sistema operativo: Guardan estado, configuración y flujo del procesador. Controlan la ejecución segura del sistema.</p>

<h4>2.2.3 Registros de estado</h4>
<p>En hardware: FLAGS. En sistemas operativos: estados del proceso (nuevo, listo, ejecución, bloqueado, finalizado).</p>

<h3>2.3 Ciclo de la Instrucción (FDE)</h3>

<h4>2.3.1 Fetch - Decode - Execute</h4>
<ol>
  <li><strong>Fetch:</strong> se trae la instrucción desde memoria.</li>
  <li><strong>Decode:</strong> la UC interpreta la instrucción.</li>
  <li><strong>Execute:</strong> la ALU o la memoria realizan la operación.</li>
</ol>

<h4>2.3.2 Segmentación</h4>
<p>Divide la memoria en segmentos con tamaños y permisos distintos. Hoy se maneja automáticamente mediante memoria virtual.</p>

<h4>2.3.3 Características</h4>
<ul>
  <li>Secuencial, automático y continuo.</li>
  <li>Requiere registros clave (PC, IR, MAR, MDR).</li>
  <li>Garantiza flujo correcto de instrucciones.</li>
</ul>

<h3>2.4 Modos de Direccionamiento</h3>
<p>Formas de localizar los operandos en memoria:</p>
<ul>
  <li><strong>Implícito:</strong> el operando está predefinido.</li>
  <li><strong>Inmediato:</strong> el valor aparece en la instrucción.</li>
  <li><strong>Directo:</strong> la instrucción indica la dirección exacta.</li>
  <li><strong>Indirecto:</strong> un registro contiene la dirección del dato.</li>
  <li><strong>Indexado:</strong> dirección base + índice.</li>
  <li><strong>Relativo:</strong> registro base + desplazamiento.</li>
</ul>

<h3>2.5 Estudio del CPU</h3>
<p>La investigación actual busca:</p>
<ul>
  <li>Optimizar algoritmos paralelos.</li>
  <li>Mejorar la distribución de carga entre procesadores.</li>
  <li>Adaptar software al hardware para mayor rendimiento.</li>
  <li>Implementar soluciones en arquitecturas multicore, clusters y grids.</li>
</ul>

<h3>Ejemplos de CPUs históricas</h3>

<h4>Intel 8086 (1978)</h4>
<ul>
  <li>16 bits, 5–10 MHz, segmentación, inicia la arquitectura x86.</li>
</ul>

<h4>Intel 80386 (1985)</h4>
<ul>
  <li>Primer x86 de 32 bits, MMU integrada, multitarea real.</li>
</ul>

<h4>Intel Core i3 (3ra Gen, 2012)</h4>
<ul>
  <li>2 núcleos / 4 hilos, 22 nm, GPU integrada, soporte DDR3, tecnologías modernas (Hyper-Threading, VT-x).</li>
</ul>
`;

const unit3Content = `
<h3>Selección de Componentes para el Ensamble de Equipo</h3>
<p>La Selección de Componentes para el Ensamble de Equipo (3.0) requiere comprender las funciones de varios subsistemas clave. El Chip Set (3.1.1) es un conjunto de circuitos integrados en la placa madre que actúa como el "centro de control", gestionando el flujo de datos entre la CPU (3.1.2), la memoria y los periféricos. Su diseño incluye el Controlador de bus (3.1.2), que regula las transferencias de datos en los buses del sistema. La gestión de Entrada/Salida (E/S) (3.1.3) se complementa con las Interrupciones (3.1.4), que son señales asíncronas que permiten a los periféricos solicitar la atención de la CPU. El Controlador de Acceso Directo a Memoria (DMA) (3.1.5) es esencial para transferir grandes bloques de datos entre los periféricos y la memoria principal sin la intervención constante de la CPU. Los Circuitos de temporización (3.1.6), incluyendo el reloj del sistema, son cruciales para sincronizar todas las operaciones de la computadora. Finalmente, los Controladores de video (3.1.7) (tarjetas gráficas o chips integrados) gestionan la salida de gráficos hacia el monitor.</p>

<p>Otros componentes fundamentales para la configuración incluyen el Almacenamiento (3.2), que abarca dispositivos como discos duros (HDD) o unidades de estado sólido (SSD) donde se guardan permanentemente los datos, y las Fuentes de alimentación (3.3), responsables de convertir la corriente alterna (AC) de la red eléctrica en la corriente continua (DC) requerida por los componentes internos del equipo. Finalmente, la elección y el diseño del equipo se adaptan a diversos Ambientes de Servicio (3.4). Esto incluye entornos de Negocios, que requieren confiabilidad y seguridad; la Industria, donde los equipos pueden necesitar ser robustos y capaces de controlar procesos; y el Comercio electrónico, que exige alta disponibilidad y capacidad de procesamiento de transacciones en línea.</p>
`;

const unit4Content = `
<h3>4.1 Aspectos básicos de la computación paralela</h3>
<ul>
  <li><strong>Definición:</strong> Técnica de dividir un problema grande en subproblemas más pequeños para ser resueltos simultáneamente por múltiples procesadores.</li>
  <li><strong>Objetivo Principal:</strong> Reducir el tiempo de ejecución y resolver problemas inviables con un solo procesador.</li>
  <li><strong>Conceptos Clave:</strong>
    <ul>
      <li><strong>Procesador/Núcleo (Core)</strong></li>
      <li><strong>Hilo (Thread)</strong></li>
      <li><strong>Ley de Amdahl:</strong> Establece la mejora máxima de velocidad limitada por la parte secuencial del programa.</li>
    </ul>
  </li>
  <li><strong>Analogía:</strong> Construir una casa (Secuencial vs. Paralelo).</li>
</ul>

<h3>4.2 Tipos de computación paralela</h3>
<ol>
  <li><strong>Paralelismo a Nivel de Bit:</strong> Aumentar el tamaño de la palabra de datos (ej. de 32 bits a 64 bits).</li>
  <li><strong>Paralelismo a Nivel de Instrucción (ILP):</strong> Ejecutar múltiples instrucciones del mismo programa dentro de un solo procesador (ej. arquitecturas pipeline y superscalar).</li>
  <li><strong>Paralelismo a Nivel de Hilo (TLP):</strong> Múltiples hilos ejecutándose concurrentemente en los núcleos (ej. procesadores multinúcleo).</li>
  <li><strong>Paralelismo a Nivel de Tarea/Proceso:</strong> Tareas o procesos independientes ejecutándose en paralelo en diferentes procesadores (ej. servidor web atendiendo múltiples usuarios).</li>
</ol>

<h3>4.3 Sistema de memoria compartida</h3>
<ul>
  <li><strong>Concepto:</strong> Múltiples procesadores comparten un único espacio de direcciones de memoria física.</li>
</ul>

<h4>Arquitectura UMA (Uniform Memory Access):</h4>
<ul>
  <li><strong>Característica:</strong> Tiempo de acceso a la memoria igual para todos los procesadores.</li>
  <li><strong>Desventaja:</strong> El bus de memoria puede ser un cuello de botella.</li>
  <li><strong>Ejemplo:</strong> Computadores multinúcleo tradicionales (SMP).</li>
</ul>

<h4>Arquitectura NUMA (Non-Uniform Memory Access):</h4>
<ul>
  <li><strong>Característica:</strong> Tiempo de acceso NO uniforme. Cada procesador tiene memoria local rápida y acceso a memoria remota más lento.</li>
  <li><strong>Ventaja:</strong> Mayor escalabilidad.</li>
  <li><strong>Desventaja:</strong> La programación requiere conciencia de la localidad de los datos.</li>
  <li><strong>Ejemplo:</strong> Servidores de gama alta con múltiples sockets de procesadores.</li>
</ul>

<h3>4.4 Sistemas de memoria distribuida</h3>
<ul>
  <li><strong>Concepto:</strong> Cada procesador (nodo) tiene su propia memoria privada e independiente; no hay espacio global de direcciones.</li>
  <li><strong>Comunicación:</strong> Se realiza mediante el <em>paso de mensajes (Message Passing)</em>.</li>
  <li><strong>Escalabilidad:</strong> Muy alta (se pueden conectar miles de nodos).</li>
  <li><strong>Ventaja:</strong> Menor costo y no hay cuellos de botella de memoria.</li>
  <li><strong>Desventaja:</strong> Programación más compleja, requiere gestión explícita de la comunicación y distribución de datos.</li>
  <li><strong>Usos:</strong> Caché distribuido, procesamiento de big data, bases de datos en memoria, computación científica, Machine Learning distribuido, etc.</li>
</ul>

<h3>4.5 Casos de estudio</h3>
<p>Se presentan ejemplos prácticos para ilustrar los conceptos:</p>
<ul>
  <li><strong>Aspectos básicos:</strong> Análisis de <em>Speedup</em>, eficiencia y la Ley de Amdahl (ej. multiplicación de matrices).</li>
  <li><strong>Tipos de paralelismo:</strong> Procesadores superescalares (ILP), servidores web (TLP), aplicación de filtros a imágenes en GPUs (Data Parallelism), simulación de clima (Task Parallelism).</li>
  <li><strong>Memoria Compartida:</strong> Programación con hilos (pthreads, <em>OpenMP</em>), problemas de sincronización (mutex y semáforos), y comparación de rendimiento en arquitecturas UMA y NUMA.</li>
  <li><strong>Memoria Distribuida:</strong> Uso de <em>MPI (Message Passing Interface)</em> (ej. resolución de ecuaciones en un cluster), proyectos como SETI@home o procesamiento de datos del LHC.</li>
</ul>

<h3>Conclusiones</h3>
<ul>
  <li>La computación paralela es fundamental para el avance científico e industrial.</li>
  <li>La elección entre memoria compartida y distribuida depende de la aplicación, el presupuesto y los requisitos de escalabilidad.</li>
  <li><strong>Memoria Compartida (UMA/NUMA):</strong> Ideal para aplicaciones de propósito general y tamaño medio.</li>
  <li><strong>Memoria Distribuida (Clusters):</strong> Base de la supercomputación moderna para poder de cómputo masivo.</li>
</ul>
`;

const unit5Content = `
<h3>5.1 PROCESADORES</h3>

<h4>Gama baja</h4>
<p>Son procesadores económicos diseñados para tareas básicas: navegar, ofimática, multimedia y trabajos escolares. Características principales:</p>
<ul>
  <li>Pocos núcleos e hilos</li>
  <li>Frecuencias moderadas</li>
  <li>Baja memoria caché</li>
  <li>Enfoque en bajo costo y bajo consumo</li>
  <li>Útiles para actividades simples, no para videojuegos pesados o edición avanzada</li>
</ul>

<p><strong>Ejemplos:</strong></p>
<ul>
  <li>Intel Celeron G5905: 2 núcleos, básico para uso diario.</li>
  <li>Intel Pentium Gold G5400: 2 núcleos / 4 hilos, multitarea ligera.</li>
  <li>Intel Core i3-12100: más potente; 4 núcleos / 8 hilos.</li>
  <li>AMD Athlon 3000G: 2 núcleos / 4 hilos, multitarea básica.</li>
  <li>AMD Ryzen 3 4100: 4 núcleos / 8 hilos, buen rendimiento básico.</li>
  <li>AMD Athlon Gold 3150G: 4 núcleos, GPU Vega integrada.</li>
</ul>

<h4>Gama media</h4>
<p>Equilibran rendimiento, precio y eficiencia. Ideales para:</p>
<ul>
  <li>Gaming 1080p</li>
  <li>Edición ligera</li>
  <li>Multitarea</li>
  <li>Computadoras de oficina y hogar</li>
</ul>
<p>Suelen tener de <strong>6 a 8 núcleos</strong>.</p>

<p><strong>Ejemplos:</strong></p>
<ul>
  <li>Intel Core i5-13400: 10 núcleos híbridos, excelente para productividad y juegos.</li>
  <li>Intel Core i5-12400F: enfocado en gaming (sin gráficos integrados).</li>
  <li>Intel Core i5-12600K: rendimiento muy alto, opción popular para gamers.</li>
  <li>AMD Ryzen 5 5600: muy eficiente para juegos, excelente precio-rendimiento.</li>
  <li>AMD Ryzen 5 7600: buena potencia y eficiencia.</li>
  <li>AMD Ryzen 5 9600X: arquitectura avanzada, alta velocidad.</li>
</ul>

<h4>Gama alta</h4>
<p>Son los más potentes, usados para:</p>
<ul>
  <li>Gaming avanzado</li>
  <li>Renderizado 3D</li>
  <li>Edición profesional</li>
  <li>Inteligencia artificial o tareas científicas</li>
</ul>
<p>Tienen muchos núcleos, altas frecuencias y grandes memorias caché.</p>

<p><strong>Ejemplos:</strong></p>
<ul>
  <li>Intel Core i9-14900K: 24 núcleos, hasta 6.0 GHz.</li>
  <li>Intel Core i9-13900K: 24 núcleos, gran potencia multitarea.</li>
  <li>Intel Core Ultra 9 285K: 24 núcleos, arquitectura moderna.</li>
  <li>Intel Core i7-14700K: 20 núcleos, excelente para creadores.</li>
  <li>AMD Ryzen 9-7950X3D: 16 núcleos + 3D V-Cache, top para gaming.</li>
  <li>AMD Ryzen 7-7800X3D: uno de los mejores procesadores para juegos.</li>
  <li>AMD Ryzen 9-9950X3D: 16 núcleos, arquitectura Zen 5.</li>
  <li>AMD Ryzen 9-7900X: 12 núcleos, alto rendimiento profesional.</li>
</ul>

<h3>5.2 TIPOS DE MEMORIAS</h3>

<h4>Memoria RAM</h4>
<ul>
  <li>Memoria principal del sistema.</li>
  <li>Guarda datos temporales de los programas en uso.</li>
  <li>Muy rápida pero <strong>volátil</strong> (se borra al apagar).</li>
  <li>Determina cuántos programas pueden ejecutarse al mismo tiempo.</li>
  <li>Se presenta en módulos reemplazables (DIMM/SODIMM).</li>
</ul>

<h4>Memoria ROM</h4>
<ul>
  <li>Memoria <strong>no volátil</strong>, su contenido no se borra.</li>
  <li>Solo lectura: no se modifica fácilmente.</li>
  <li>Contiene información esencial del sistema (por ejemplo, firmware).</li>
  <li>Presente en celulares, computadoras, consolas, etc.</li>
</ul>

<h4>Memoria Caché</h4>
<ul>
  <li>Memoria rápida integrada en el procesador.</li>
  <li>Guarda datos e instrucciones de uso frecuente.</li>
  <li>Reduce el tiempo de espera de la CPU.</li>
  <li><strong>Niveles:</strong>
    <ul>
      <li><strong>L1:</strong> la más rápida y pequeña.</li>
      <li><strong>L2:</strong> más grande, un poco más lenta.</li>
      <li><strong>L3:</strong> la más grande y compartida entre núcleos.</li>
    </ul>
  </li>
</ul>
<p>Permite que la CPU trabaje más rápido sin depender tanto de la RAM.</p>

<h4>Memoria Virtual</h4>
<ul>
  <li>Espacio del disco duro usado como extensión de la RAM.</li>
  <li>Permite ejecutar más programas aunque la RAM sea limitada.</li>
  <li>Usa un archivo llamado <em>swap</em> o <em>paginación</em>.</li>
  <li>Es más lenta que la RAM, pero evita errores por falta de memoria.</li>
</ul>
`;

const units = [
  { id: 1, title: 'Unidad 1: Arquitectura de Cómputo', content: unit1Content },
  { id: 2, title: 'Unidad 2: Estructura y Funcionamiento del CPU', content: unit2Content },
  { id: 3, title: 'Unidad 3: Selección de Componentes', content: unit3Content },
  { id: 4, title: 'Unidad 4: Computación Paralela', content: unit4Content },
  { id: 5, title: 'Unidad 5: Procesadores y Tipos de Memoria', content: unit5Content }
];

export default function App() {
  const [activeUnit, setActiveUnit] = useState(null);

  const selectUnit = (id) => {
    setActiveUnit(activeUnit === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-purple-100 to-purple-200">
      <Hero />
      <div id="unidades" className="pt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-3xl p-6 mb-8 shadow-xl">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">Selecciona una Unidad</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {units.map((unit) => (
                <button
                  key={unit.id}
                  onClick={() => selectUnit(unit.id)}
                  className={`px-4 py-3 rounded-xl font-medium transition-all duration-300 border-2 ${
                    activeUnit === unit.id
                      ? 'bg-purple-600 text-white border-purple-600 shadow-lg'
                      : 'bg-white text-gray-700 border-gray-200 hover:bg-purple-50 hover:border-purple-300'
                  }`}
                >
                  {unit.title}
                </button>
              ))}
            </div>
          </div>

          {activeUnit && (
            <div className="mb-8">
              {units.find((u) => u.id === activeUnit) && (
                <UnitSection
                  title={units.find((u) => u.id === activeUnit).title}
                  content={units.find((u) => u.id === activeUnit).content}
                  id={`unit-${activeUnit}`}
                />
              )}
            </div>
          )}
        </div>
      </div>

      <footer className="bg-purple-600 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-xl font-bold mb-4">Contacto</h3>
          <p className="mb-2">Email: xxxxxxxxxx@edith.torres</p>
          <p>Teléfono: xxx-xxx-xxxx</p>
        </div>
      </footer>
    </div>
  );
}