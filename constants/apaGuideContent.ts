import { GuideSection } from '../types';

export const GUIDE_CONTENT: GuideSection[] = [
  {
    id: 'introduccion',
    title: 'Introducción',
    subsections: [
      {
        id: 'intro',
        title: 'Introducción',
        content: [
          {
            type: 'paragraph',
            content:
              'La academia de posgrado de la Escuela Normal Superior del Estado de Chihuahua “Profr. José E. Medrano R.” ofrece el presente documento de apoyo a las actividades que se desarrollan en el programa de Maestría en Educación para el Desarrollo Profesional Docente. Su intención es guiar a estudiantes y profesores en la presentación de trabajos escritos que se elaboran de manera regular en cada uno de los cursos que integran la malla curricular del programa; así como en el documento de grado, proyecto integrador, publicaciones editoriales y demás productos académicos que se realizan con la intención de darlos a conocer a un público más amplio y que por ello demandan mayor claridad, cuidado y atención a los detalles de escritura y formato.',
          },
          {
            type: 'paragraph',
            content:
              'Los aspectos que se incluyen en este documento no pretenden convertirse en un instructivo que deba seguirse al pie de la letra, sino más bien representa un auxiliar que se construye a partir de las recomendaciones del Manual de Publicaciones de la American Psychological Association (Estilo APA séptima edición en inglés, cuarta en español), que actualmente es el referente más utilizado en educación, psicología, enfermería, trabajo social, comunicación y otras disciplinas.',
          },
          {
            type: 'paragraph',
            content:
              'El Estilo APA consiste en una serie de recomendaciones que estandarizan los métodos y la terminología para la presentación de trabajos académicos, con la intención de que la comunicación sea clara y precisa, pero en ningún caso se sobrepone a las normas del idioma español o a las convencionalidades adoptadas por la academia de posgrado de la institución, pues esta última es la instancia que determina los ajustes que habrán de realizarse.',
          },
          {
            type: 'paragraph',
            content:
              'El Estilo APA es muy amplio e incluye aspectos de escritura, gramática, lenguaje, formato, etc., que lo convierten en una guía valiosa para alcanzar la excelencia en la escritura académica, sin embargo en este documento nos limitamos a destacar las recomendaciones básicas de estructura del escrito, elementos de formato, citación y referencias; quedando abierta la posibilidad para que los aspectos que no hayan sido abordados se retomen de la versión séptima en inglés (http://www.apastyle.org/) o de la cuarta edición impresa en español (Manual Moderno, 2021).',
          },
          {
            type: 'paragraph',
            content:
              'Esta guía se desarrolla a partir de la idea original del Dr. Joel Orozco González, MC de Metodología de la Investigación I y II, como un recurso de apoyo para los estudiantes de posgrado.',
          },
        ],
      },
    ],
  },
  {
    id: 'elementos_escrito',
    title: 'Elementos del Escrito',
    subsections: [
      {
        id: 'titulo',
        title: 'Título',
        content: [
          { type: 'heading2', content: 'Título' },
          {
            type: 'list',
            content: [
              'Debe resumir la idea principal del escrito de manera sencilla y atractiva para los lectores.',
              'No hay un límite de palabras establecido, pero es recomendable que sea claro y conciso, directamente relacionado con el contenido del trabajo.',
              'No se recomienda su redacción en formato de pregunta ni que se utilicen abreviaturas.',
              'Evitar el uso de números o signos que hagan referencia a notas explicativas al pie de página, pues estas se pueden incluir en las secciones del trabajo.',
            ],
          },
        ],
      },
      {
        id: 'resumen',
        title: 'Resumen',
        content: [
          { type: 'heading2', content: 'Resumen' },
          {
            type: 'paragraph',
            content: 'Es una síntesis abreviada y detallada del contenido y regularmente se requiere en trabajos extensos de los cuales el lector necesita tener un panorama general de lo que encontrará a lo largo del escrito. Las especificaciones dependen del tipo de producto, contando con una extensión máxima de una cuartilla para los documentos de grado o limitado a cierto número de palabras (no mayor a 250) cuando se trata de un artículo para revista. No se requiere de este apartado para los trabajos de los cursos a menos que la persona responsable así lo solicite. Las generalidades que guían su elaboración son:',
          },
          {
            type: 'list',
            content: [
                'Escribir en un solo párrafo y sin sangría en la primera línea.',
                'Evitar incluir siglas, abreviaturas o referencias a autores.',
                'Presentar la información resumida y ordenada de acuerdo al tipo de escrito, por ejemplo: tema, objetivos, principales ejes de análisis y conclusiones; en el caso de un ensayo académico.'
            ],
          },
        ],
      },
      {
        id: 'palabras_clave',
        title: 'Palabras Clave',
        content: [
          { type: 'heading2', content: 'Palabras clave' },
          { type: 'paragraph', content: 'Son palabras, frases o acrónimos que describen los aspectos más importantes del escrito y su función es esencialmente para indización en bases de datos electrónicas, de manera que se facilite su localización. Por esta razón no se requiere en la presentación de trabajos de los cursos o en otro tipo de productos que no se vayan a difundir en medios electrónicos. Las recomendaciones generales son:'},
          {
            type: 'list',
            content: [
              'Escribir la etiqueta “Palabras clave:” seguida de un máximo de 5 términos separados por comas y con punto final.',
              'Usar mayúscula inicial solamente en las que tienen función de nombres propios.',
              'Pueden organizarse alfabéticamente si así se desea.',
            ],
          },
        ],
      },
      {
        id: 'cuerpo_trabajo',
        title: 'Cuerpo del Trabajo',
        content: [
            { type: 'heading2', content: 'Cuerpo del trabajo (texto)' },
            { type: 'paragraph', content: 'Es el apartado donde se incluye el contenido general del trabajo y su estructura depende del tipo de producto (documento de grado, proyecto integrador, ensayo académico, artículo para revista, etc.), por lo cual deben atenderse las especificaciones que se dicten para cada caso. Las recomendaciones generales son:'},
            {
                type: 'list',
                content: [
                    'Incluir los apartados según el tipo de producto, por ejemplo: capítulos para el caso del documento de grado; introducción, desarrollo y conclusiones para un ensayo académico; introducción, sustento teórico, metodología, resultados y discusión, y conclusiones para un artículo científico; etc.',
                    'Atender adecuadamente los criterios de formato para la estructuración de los títulos y subtítulos; así como para el uso de tablas y figuras.',
                    'Seguir los principios de citación con todas las referencias utilizadas para la elaboración del trabajo.',
                    'Indicar el significado completo de siglas la primera vez que se usen y posteriormente incluir solamente la sigla. Ejemplo: Organización para la Cooperación y el Desarrollo Económicos (OCDE), Universidad Nacional Autónoma de México (UNAM), etc.',
                    'Marcar en cursiva los términos que proceden de otro idioma (check in, smartphone, modus operandi, etc.), aunque es preferible usar las palabras en español cuando se refieran a términos comunes, por ejemplo: Correo electrónico en vez de email, Tableta electrónica en vez de Tablet, Captura de pantalla en vez de screenshot, etc. (la recomendación no aplica para palabras que actúan como nombres propios como Facebook, que se utiliza tal cual).'
                ]
            }
        ]
      },
      {
        id: 'referencias',
        title: 'Listado de Referencias',
        content: [
            { type: 'heading2', content: 'Listado de referencias' },
            { type: 'paragraph', content: 'Este apartado proporciona información confiable para que el lector localice las obras citadas en el cuerpo del trabajo y su extensión depende del nivel de profundidad con que se haya fundamentado el escrito. Las indicaciones generales y ejemplos para cada tipo de referencia se presentan en el apartado correspondiente en elementos de formato.' }
        ]
      },
      {
        id: 'notas_pie',
        title: 'Notas al pie de página',
        content: [
            { type: 'heading2', content: 'Notas al pie de página' },
            { type: 'paragraph', content: 'Es una breve nota que proporciona contenido adicional o una atribución de derechos de autor y se pueden incluir en cualquier tipo de escritos. Normalmente se utilizan las opciones predeterminadas que ofrecen los procesadores de textos. Las recomendaciones generales son:'},
            {
                type: 'list',
                content: [
                    'Incluir solamente aspectos que complementen o mejoren la información sustantiva del texto, pero no datos complicados o irrelevantes.',
                    'Usar numeración arábiga en superíndice.',
                    'No están destinadas a consignar referencias a autores ya que estas deben incluirse en las citas.'
                ]
            }
        ]
      },
      {
        id: 'anexos',
        title: 'Anexos o apéndices',
        content: [
            { type: 'heading2', content: 'Anexos o apéndices' },
            { type: 'paragraph', content: 'Están destinados a incluir material que complemente el contenido del escrito, pero que podría distraer o ser inapropiado si se incluye en el cuerpo del trabajo, como son instrumentos aplicados a los participantes de un estudio, pruebas, escalas o descripciones detalladas. No se incluyen gráficas o figuras que bien pueden aparecer en los aparatados correspondientes del escrito a menos que sean de carácter secundario. Las recomendaciones generales son:'},
            {
                type: 'list',
                content: [
                    'Incluirlos después de las referencias.',
                    'Incluir el nombre de “Anexos o Apéndices” seguido por la numeración arábiga consecutiva y una descripción breve de su contenido en párrafo aparte, con el mismo formato usado para las tablas y figuras.',
                    'Cada anexo debe aparecer mencionado al menos una vez en el cuerpo del trabajo, por ejemplo: “ver Anexo 1”, “Como se muestra en el Anexo 1”, “(Anexo 1)”.'
                ]
            }
        ]
      }
    ]
  },
  {
    id: 'elementos_formato',
    title: 'Elementos de Formato',
    subsections: [
        {
            id: 'formato_general',
            title: 'General',
            content: [
                { type: 'paragraph', content: 'En la elaboración de cualquier trabajo es importante seguir los lineamientos de formato, ya que su presentación demuestra esmero, dedicación y profesionalismo. Por el contrario, los detalles y omisiones pueden generar la impresión de falta seriedad del autor en la elaboración del escrito.'}
            ]
        },
        {
            id: 'tipografia',
            title: 'Tipografía',
            content: [
                { type: 'heading2', content: 'Tipografía' },
                { type: 'paragraph', content: 'Aunque la tipografía aceptada actualmente es muy variada, se recomienda el uso de Times New Roman de 12 puntos (tamaño 12) para el texto general y títulos, a excepción de las notas al pie de página y notas explicativas en tablas y/o figuras, que van en tamaño 11.'}
            ]
        },
        {
            id: 'margenes',
            title: 'Márgenes',
            content: [
                { type: 'heading2', content: 'Márgenes' },
                { type: 'paragraph', content: 'Se utilizan las medidas predeterminados en cada tipo de procesador de textos, aunque también se pueden configurar manualmente con 2.54 centímetros (una pulgada) en todos sus lados. Solamente en el documento de grado se puede solicitar extensión distinta en el margen izquierdo cuando hay necesidad de imprimir y encuadernar el documento (3.8 cm o 1.5 pulgadas).'}
            ]
        },
        {
            id: 'sangria',
            title: 'Sangría',
            content: [
                { type: 'heading2', content: 'Sangría' },
                { type: 'paragraph', content: 'Cada párrafo del documento debe tener una sangría de 1.25 centímetros y normalmente la tecla de tabulación está ajustada automáticamente de esa manera. Las excepciones aplican en:'},
                {
                    type: 'list',
                    content: [
                        'En el resumen, primer párrafo de cada título y subtítulo, citas textuales, notas explicativas en tablas y figuras, y notas al pie de página.',
                        'En el listado de referencias, que va con sangría francesa.',
                        'En la primera línea después de una cita textual, tabla o figura.'
                    ]
                }
            ]
        },
        {
            id: 'alineacion',
            title: 'Alineación',
            content: [
                { type: 'heading2', content: 'Alineación' },
                { type: 'paragraph', content: 'La alineación de todos los párrafos en justificada y sin corte de palabras con guiones. Igualmente, no se deben cortar manualmente los DOI o URL largos, aunque se permiten los que haga automáticamente el procesador de texto, conservando el mismo formato.'}
            ]
        },
        {
            id: 'paginacion',
            title: 'Paginación',
            content: [
                { type: 'heading2', content: 'Paginación' },
                { type: 'paragraph', content: 'Las indicaciones dependen del tipo de trabajo que se trate, pero en ausencia de un criterio específico, se debe utilizar numeración arábiga consecutiva desde la primera hoja, en la parte superior derecha.'}
            ]
        },
        {
            id: 'espaciado',
            title: 'Espaciado',
            content: [
                { type: 'heading2', content: 'Espaciado' },
                { type: 'paragraph', content: 'Debe escribir con interlineado de 1.5 líneas y sin espacio entre párrafos. La sangría al inicio de cada párrafo sirve precisamente para distinguir visualmente cuando hay uno nuevo. Las excepciones a esta regla son en las tablas, gráficas, notas al pie de página, notas en tablas y figuras, y anexos, que pueden llevar interlineado sencillo.'},
                { type: 'paragraph', content: 'Los saltos de página dependerán de las especificaciones para cada tipo de trabajo, pues en el documento de grado, por ejemplo, es recomendable que cada capítulo inicie en hoja nueva, mientras que en un ensayo académico cada título y subtítulo está antecedido por un salto de línea.'}
            ]
        },
        {
            id: 'encabezados',
            title: 'Niveles de Encabezados',
            content: [
                { type: 'heading2', content: 'Niveles de encabezados' },
                { type: 'paragraph', content: 'Los encabezados son títulos y subtítulos que permiten agrupar conjuntos de párrafos (ideas) de acuerdo con un criterio determinado. Se presentan los cinco niveles y sus respectivos formatos en la Tabla 1.'},
                { 
                    type: 'example',
                    content: {
                        title: 'Nivel 1',
                        description: [
                            'Letra de 12 puntos, centrado, en mayúsculas y negritas, sin punto final. Básicamente se usa en el nombre del capítulo para el documento de grado o en los nombres de los apartados generales en un ensayo académico.',
                            'Ejemplo: BARRERAS PARA EL APRENDIZAJE Y LA PARTICIPACIÓN: UNA PROPUESTA PARA SU CLASIFICACIÓN'
                        ]
                    }
                },
                { 
                    type: 'example',
                    content: {
                        title: 'Nivel 2',
                        description: [
                            'Tipo enunciado, letra de 12 puntos, alineado a la izquierda y en negritas, sin punto final.',
                            'Ejemplo: Principales elementos que caracterizan la dislexia'
                        ]
                    }
                },
                { 
                    type: 'example',
                    content: {
                        title: 'Nivel 3',
                        description: [
                            'Tipo enunciado, letra de 12 puntos, alineado a la izquierda y en cursiva, sin punto final.',
                            'Ejemplo: Características de la comunicación asertiva'
                        ]
                    }
                },
                { 
                    type: 'example',
                    content: {
                        title: 'Nivel 4',
                        description: [
                            'Tipo enunciado, letra de 12 puntos, con sangría, en negritas, alineado a la izquierda y con punto final.',
                            'Ejemplo: El liderazgo democrático. El apartado comienza en la misma línea y continua como un párrafo normal.'
                        ]
                    }
                },
                 { 
                    type: 'example',
                    content: {
                        title: 'Nivel 5',
                        description: [
                            'Tipo enunciado, letra de 12 puntos, con sangría, en negritas y cursiva, alineado a la izquierda y con punto final.',
                            'Ejemplo: Organización del centro migrante. El apartado comienza en la misma línea y continua como un párrafo normal.'
                        ]
                    }
                }
            ]
        }
    ]
  },
  {
    id: 'tablas_figuras',
    title: 'Tablas y Figuras',
    subsections: [
        {
            id: 'tablas_figuras_intro',
            title: 'Introducción',
            content: [
                { type: 'paragraph', content: 'Los trabajos académicos pueden incluir una variedad de figuras y tablas que deberán estar numeradas en forma consecutiva y acompañadas de un título descriptivo. Su contenido debe ser justo y necesario para comunicar al lector lo que se desea. Las tablas (y cuadros) deben ser concisas y tener relación directa con el contenido del trabajo, aunque su diseño permite comprenderlas independiente del texto del documento. Las figuras pueden ser gráficas, diagramas, mapas, dibujos, fotografías, etc. Se presentan las siguientes recomendaciones en ambos tipos de elementos:'},
                {
                    type: 'list',
                    content: [
                        'Identificar en la parte superior la etiqueta de Tabla o Figura y su número consecutivo en negritas, sin punto final y alienado a la izquierda.',
                        'Clocar en la siguiente línea la descripción del elemento en cursiva, sin punto final y alineado a la izquierda.',
                        'Ajustar para que ocupen el espacio necesario y para que aparezcan centradas.',
                        'Citar en el párrafo correspondiente en dos formas. Directa: “como se muestra en la Tabla 3, los resultados arrojan que...” Indirecta: “La relación que existe entre el abandono escolar y el nivel de ingreso de la familia es alta (ver figura 5)”.',
                        'Colocar en la parte inferior la etiqueta de “Fuente:” seguida de la referencia que corresponda, en texto centrado. Cuando se trata de una creación original del autor, la fuente será: “Elaboración personal”, “Construcción personal”, “Elaboración del autor”, etc.',
                        'Incluir debajo del elemento la etiqueta de “Nota:” cuando sea necesario describir el contenido que no puede entenderse claramente a partir de la información que se presenta. Para esta parte se utiliza letra de 11 puntos en texto justificado.'
                    ]
                }
            ]
        },
        {
            id: 'ejemplo_tabla',
            title: 'Ejemplo de Tabla',
            content: [
                { type: 'heading2', content: 'Ejemplo de tabla'},
                { 
                    type: 'table',
                    content: {
                        title: 'Tabla 2',
                        subtitle: 'Beneficios de la transferencia de conocimiento',
                        headers: ['Grupo de participantes', 'Desarrollo organizacional', 'Ahorro de tiempo', 'Resolución de problemas', 'Recursos económicos'],
                        rows: [
                            ['Docentes', ['■ Claridad en los objetivos', '■ Reducción de la brecha entre la academia y la sociedad.', '■ Fomentar la interacción de la triple hélice (gobierno, organismos empresariales y la academia)'], '■ Ahorro de tiempo', ['■ Cumplimiento de la misión de la institución', '■ Solución de problemas de la comunidad'], '■ Obtención de recursos económicos.'],
                            ['Entidades sociales', '■ Crecimiento institucional', '■ Rapidez en las actividades', '', '']
                        ],
                        source: 'Fuente: Armendáriz-Núñez et al. (2022).'
                    }
                }
            ]
        },
        {
            id: 'ejemplo_figura',
            title: 'Ejemplo de Figura',
            content: [
                { type: 'heading2', content: 'Ejemplo de figura'},
                { type: 'image-bar-chart', content: ''}
            ]
        }
    ]
  },
  {
    id: 'citas',
    title: 'Elaboración de Citas',
    subsections: [
        {
            id: 'citas_intro',
            title: 'Introducción a Citas',
            content: [
                { type: 'paragraph', content: 'Para sustentar un trabajo académico es necesario apoyarse en trabajos o ideas que han sido externadas por otros a lo largo de la historia. Es una cuestión de honestidad académica hacer referencia a las personas u obras que aportaron las ideas que se incluyen para robustecer el trabajo propio. Dos datos que siempre deben aparecer en todo tipo de cita son: el apellido del autor o autores del escrito (sin anotar nombres propios ni iniciales) y la fecha de publicación. En los casos de citas textuales, otro dato que debe incluirse es la página (p.) o páginas (pp.) de donde proviene el texto que se está transcribiendo. En este sentido es fundamental consultar referencias y citar de manera adecuada la información, para evitar problemas de plagio. Se deben tomar en cuenta las siguientes consideraciones:'},
                {
                    type: 'list',
                    content: [
                        'Citar solamente las obras que se hayan incorporado en la lista de referencias.',
                        'Dar crédito mediante una cita textual cuando se transcriban más de cinco palabras con la misma estructura que tienen en la obra consultada o mediante una cita de paráfrasis cuando se comentan esas ideas con palabras propias.',
                        'Solamente en los casos donde el autor utiliza los dos apellidos unidos mediante un guion se conserva de esa manera en la cita. Ejemplo: (González-Moreno, 2018). En el resto de los casos se utiliza exclusivamente el primer apellido del autor o autores. Ejemplo: Gaete (2020) o García y Rodríguez (2020).',
                        'Priorizar el uso de fuentes primarias y usar fuentes secundarias con moderación (las citas de citas).',
                        'Evitar el uso de citas en bloque que se prolonguen por más de media cuartilla, pues en ese caso será más conveniente que el lector se remita a la fuente citada de manera directa.',
                        'Utilizar seudónimos cuando se inserte información de entrevistas realizadas con participantes de una investigación, de manera que se respeten los principios éticos de confidencialidad. Cuando se trate de comunicaciones personales establecidas en pláticas informales, llamadas telefónicas, correos electrónicos, etc., colocar la cita correspondiente, por ejemplo: R. Gutiérrez Medrano (comunicación personal, 16 de junio de 2015), (R. Gutiérrez Medrano, comunicación personal, 16 de junio de 2015).',
                        'En los casos donde se repite una obra citada, no se deben utilizar abreviaturas como Ibid., ibidem., óp. cit., etc.'
                    ]
                }
            ]
        },
        {
            id: 'cita_textual_corta',
            title: 'Cita Textual Corta',
            content: [
                { type: 'heading2', content: 'Cita textual corta' },
                { type: 'paragraph', content: 'Es cuando se copia literally una frase o un párrafo de un escrito y su extensión es menor a 40 palabras. El texto citado se pone entre comillas para distinguirlo del resto de la información del párrafo. Ejemplos:' },
                {
                    type: 'example',
                    content: {
                        title: 'Cita parentética',
                        description: ['Desde otra perspectiva, la investigación que se realiza, tanto en la búsqueda de la temática como en el análisis de la propuesta, se ubica metodológicamente dentro del estudio de caso, pues es una forma de “ayudar a entender los fenómenos humanos de modo que ofrece una comprensión más profunda de estos. Proporciona información única, inalcanzable por otro método” (Coolican, 1977, pp. 17-18).']
                    }
                },
                {
                    type: 'example',
                    content: {
                        title: 'Cita narrativa',
                        description: ['Al interpretar estos resultados, Robbins et al. (2003) sugirieron que los “terapeutas en casos de deserción pueden haber validado, sin darse cuenta, la negatividad de los padres hacia el adolescente y ni responder adecuadamente a las necesidades o preocupaciones de este” (p. 541), contribuyendo con un clima de absoluta negatividad.']
                    }
                }
            ]
        },
        {
            id: 'cita_textual_larga',
            title: 'Cita Textual Larga',
            content: [
                { type: 'heading2', content: 'Cita textual larga' },
                { type: 'paragraph', content: 'Es aquella que contiene 40 palabras o más copiadas textualmente de la fuente original (cuatro renglones o más). Se escribe en forma de bloque: en párrafo aparte, sin comillas, sin sangría inicial y desplazando el bloque completo 1.25 centímetros a la derecha del margen izquierdo. Ejemplos:' },
                {
                    type: 'example',
                    content: {
                        title: 'Cita parentética',
                        description: ['También el edificio escolar refleja la importancia que en la educación de esa época se le daba a la higiene, como lo demuestra el siguiente relato:', 'Una condición esencial para garantizar la higiene de casas o habitaciones era la ventilación o la libre circulación del aire. Para el caso de la Ciudad de México los médicos especificaban que las habitaciones debían contar con un mínimo de 30 metros cúbicos por individuo y que la altura de los techos no debía ser inferior a 3.75 metros. Los edificios y casas, además, debían contar con buena iluminación solar y/o eléctrica ‘para que alumbre todo y nos haga ver la suciedad para proceder al aseo, que es la primera condición de higiene. Era particularmente benéfica la luz solar (Staples, 2009, p. 234).']
                    }
                },
                 {
                    type: 'example',
                    content: {
                        title: 'Cita narrativa',
                        description: ['Una primera categorización del currículo es que se inscribe dentro del campo de las ciencias de la educación debido a las aportaciones que realizan varias ciencias y disciplinas que explican cómo llevar a cabo la enseñanza dentro de un sistema educativo. Al respecto, Díaz-Barriga (2003) menciona que:', 'El campo del currículo se fue construyendo como un saber multidisciplinario con aspectos de la sociología, historia, administración y economía para fundamentar los planes de estudio, así como de la psicología y la didáctica para las propuestas de programas que finalmente se combinaron con aportaciones de la antropología y de los desarrollos de los saberes “micro” (historias de vida, microsociología) para dar cuenta de lo que acontece en el aula. A todo ello, se agrega una visión epistemológica y filosófica que busca elucidar el valor conceptual del campo o derivar conceptos del mismo a alguna de las vertientes del campo curricular (p. 8).']
                    }
                }
            ]
        },
        {
            id: 'cita_indirecta',
            title: 'Cita Indirecta (Parafraseo)',
            content: [
                { type: 'heading2', content: 'Cita indirecta o parafraseo' },
                { type: 'paragraph', content: 'Es cuando se parafrasea al autor o se presenta un resumen breve de un escrito con palabras propias. En este caso se dan los créditos correspondientes ya que no se trata de conjeturas o reflexiones que surgen de quien elabora el trabajo, sino que se trata de ideas reelaboradas a partir de la consulta de otra fuente. Para estos casos solamente es necesario consignar apellido del autor y fecha de publicación. Ejemplos:' },
                {
                    type: 'example',
                    content: {
                        title: 'Cita parentética',
                        description: ['La autora asume que la alta dirección debe participar de manera activa en todas las fases de aprendizaje para que, por un lado, sea el modelo a seguir, y por otro, sea el transmisor de la información que se desea permear en la organización (González, 2010).']
                    }
                },
                {
                    type: 'example',
                    content: {
                        title: 'Cita narrativa',
                        description: ['En este trabajo coincidimos con lo señalado por Ornelas (2009) en el sentido que la escuela mexicana históricamente ha asumido un papel asistencialista que va más allá de sus funciones pedagógicas, pues atiende asuntos de alimentación del alumnado, cuidado de la salud, prevención de la violencia, entre muchas otras tareas.']
                    }
                }
            ]
        },
        {
            id: 'cita_de_cita',
            title: 'Cita de Cita',
            content: [
                { type: 'heading2', content: 'Cita de cita' },
                { type: 'paragraph', content: 'Es cuando se cita a un autor que, a su vez, está citando a otro autor. La cita puede ser textual o indirecta, siendo los lineamientos de los dos casos anteriores aplicables.' },
                {
                    type: 'example',
                    content: {
                        title: '',
                        description: ['El directivo “ideal” es aquel que tiene la capacidad de conjugar los procesos de trabajo en el aula y los del trabajo, lo que implica el movimiento general y organizacional de la escuela (Immegart, citado en González 2010, p. 67).']
                    }
                }
            ]
        }
    ]
  },
  {
    id: 'referencias',
    title: 'Listado de Referencias',
    subsections: [
        {
            id: 'referencias_intro',
            title: 'Generalidades',
            content: [
                {type: 'paragraph', content: 'Las referencias que se enlistan en el documento de grado, ensayos académicos o en cualquier otro tipo de productos, representan la información que fue consultada, revisada y utilizada por quien elabora su escrito. Para cada elemento se presenta un conjunto de datos que permiten localizar la fuente original. La sección de referencias se incluye al término del trabajo académico y muestra, en orden alfabético de autores, a todos aquellos, y sólo aquellos documentos que fueron citados en el cuerpo del trabajo. Los aspectos generales a considerar son:'},
                {
                    type: 'list',
                    content: [
                        'Incluir en el listado todas las obras que hayan sido citadas en el cuerpo del trabajo.',
                        'Organizar todos los elementos con sangría francesa y por orden alfabético.',
                        'En el contexto latinoamericano es recomendable el uso de los dos apellidos de autor/es (solamente en esta sección ya que para la cita se utiliza solo el primer apellido).',
                        'Los apellidos que inician con “de”, “de la”, etc. (de Hoyos, de la Garza) quedan como tal: De Hoyos, De la Garza.',
                        'Si existen diferentes referencias de un mismo autor, se organizan por fecha de publicación: Moreira, M. A. (1991) va primero que Moreira, M. A. (1993). En caso de tener el mismo año, se le asignan letras de acuerdo al alfabeto en minúsculas: Moreira, M. A. (1991a), Moreira, M. A. (1991b), etc.',
                        'En las referencias de trabajos en español debe evitarse el uso del símbolo & para enumerar dos o más autores. En su lugar debe usarse la conjunción “y”.'
                    ]
                }
            ]
        },
        {
            id: 'ref_libro',
            title: 'Libro',
            content: [
                { type: 'heading2', content: 'Libro' },
                { type: 'paragraph', content: 'Apellido del Autor, A. (fecha). Título de la obra en cursiva. Editorial. Ejemplos:'},
                { type: 'example', content: { title: 'Libro de un autor', reference: 'Alvarado Licón, C. M. (2002). Tarahumara: una tierra herida. Instituto Chihuahuense de la Cultura.', citation:['Cita: Alvarado (2002) o (Alvarado, 2002).'] } },
                { type: 'example', content: { title: 'Libro de dos autores', reference: 'López Valles, C., y Payán Franco, H. (2003). Oñate: conquistador de Nuevo México. Instituto Chihuahuense de la Cultura.', citation:['Cita: López y Payán (2003) o (López y Payán, 2003).'] } },
                { type: 'example', content: { title: 'Libros de más de tres autores', reference: 'Pereyra, C., Villoro, L., González L., Blanco, J. J., Florescano, E., Córdova, A., Aguilar Camín, H., Monsiváis, C., Guilly, A., y Bonfil Batalla, G. (1980). Historia ¿para qué? Siglo XXI Editores.', citation:['Cita: Pereyra et al. (1980) o (Pereyra et al., 1980).'] } },
                { type: 'example', content: { title: 'Libro con editores (Ed.) o coordinadores (Coords.)', reference: 'Trujillo Holguín, J. A., y Dino Morales L. I. (Coords.). (2018). Debate legislativo y educación. El artículo tercero a cien años de la Constitución Política de 1917. Red de Investigadores Educativos Chihuahua.', citation:['Cita: Trujillo y Dino (2018) o (Trujillo y Dino, 2018).'] } },
            ]
        },
         {
            id: 'ref_capitulo',
            title: 'Capítulo de Libro',
            content: [
                { type: 'heading2', content: 'Capítulo de libro' },
                { type: 'paragraph', content: 'Apellido del Autor, A. (fecha). Título del capítulo. En B. Apellido del autor, Título del libro en cursiva (pp. del capítulo). Editorial. Ejemplo:'},
                { type: 'example', content: { title: '', reference: 'Ruíz Benítez, I. (2018). Una visión del pasado personal que me llevó a ser profesor. En J. A. Trujillo Holguín, C. A. Estrada Loya y J. L. García Leos (coords.), Desarrollo profesional docente: relatos autobiográficos de maestros en servicio (pp. 27-37). Escuela Normal Superior Profr. José E. Medrano R.', citation:['Cita: Ruiz (2018) o (Ruíz, 2018).'] } },
            ]
        },
        {
            id: 'ref_revista',
            title: 'Artículo de Revista',
            content: [
                { type: 'heading2', content: 'Artículo de revista' },
                { type: 'paragraph', content: 'Apellido del Autor, A. (fecha). Título del artículo. Nombre de la revista en cursiva, vol.(Núm.), número de página inicial-número de página final. DOI o URL donde se encuentra el artículo. Ejemplo:'},
                { type: 'example', content: { title: 'Artículo de autor único', reference: 'Díaz Gómez, E. R. (2019). Educación para la empleabilidad: enfoque de la investigación educativa. IE Revista de Investigación Educativa de la REDIECH, 10(19), 221-238. https://doi.org/10.33010/ie_rie_rediech.v10i19.715', citation:['Cita: Díaz (2019) o (Díaz, 2019).'] } },
            ]
        },
        {
            id: 'ref_web',
            title: 'Sitio Web',
            content: [
                { type: 'heading2', content: 'Sitio web' },
                { type: 'paragraph', content: 'Apellido del Autor, A. (fecha). Título del sitio web en cursiva. URL del sitio consultado. Ejemplos:'},
                { type: 'example', content: { title: 'Sitio web', reference: 'Silva, C. (2015). Cómo reconocer la dislexia en adultos. http://www.ladislexia.net/dislexia-en-adultos/', citation:['Cita: Silva (2015) o (Silva, 2015).'] } },
                { type: 'example', content: { title: 'Sitio web de noticias', reference: 'Fuentes, M. L. (2022, 16 de julio). Los oscuros riesgos en internet [Artículo]. Aristegui Noticias. https://aristeguinoticias.com/1607/opinion/los-oscuros-riesgos-en-internet-articulo/', citation:['Cita: Fuentes (2022) o (Fuentes, 2022).'] } },
            ]
        },
        {
            id: 'ref_periodico',
            title: 'Periódico',
            content: [
                 { type: 'heading2', content: 'Artículo de periódico' },
                 { type: 'example', content: { title: 'Artículo en periódico impreso', reference: 'Xantomila, G. (2018, 3 de septiembre). Promueven leyes que combaten impunidad. El Heraldo de Chihuahua, p. 7.', citation:['Cita: Xantomila (2018) o (Xantomila, 2018).'] } },
                 { type: 'example', content: { title: 'Artículo en periódico en línea', reference: 'Jarquín Ramírez, M. (2019, 28 de julio). Reforma educativa: el negocio que debe terminar. La Jornada. https://www.jornada.com.mx/2019/07/28/opinion/013a1pol', citation:['Cita: Jarquín (2019) o (Jarquín, 2019).'] } },
            ]
        },
    ],
  },
  {
    id: 'tools',
    title: 'Herramientas',
    subsections: [
      {
        id: 'citation_generator',
        title: 'Generador de Citas',
        content: [],
        component: 'CitationGenerator',
      },
    ],
  },
];