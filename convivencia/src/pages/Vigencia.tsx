import { Callout, Crumb, Src } from '../components/ui';
import type { DocId } from '../data/sources';
import { addBusinessDays, addCalendarDays, formatLong } from '../lib/plazos';

const PUB = '2026-10-17';
const VIG = '2026-10-18';

interface Fila {
  doc: DocId;
  at: string;
  que: string;
  plazo: string;
  fecha?: string;
  nota?: string;
}

const FILAS: Fila[] = [
  { doc: 'MLCEC', at: 'transitorio tercero', que: 'SEyD emite guías operativas, lineamientos, criterios y formatos para implementar el Marco', plazo: '90 días hábiles desde la entrada en vigor', fecha: addBusinessDays(VIG, 90) },
  { doc: 'PU', at: 'transitorio séptimo', que: 'SEyD expide o actualiza manuales, guías, formatos y herramientas para implementar el Protocolo Único', plazo: '90 días hábiles desde la entrada en vigor', fecha: addBusinessDays(VIG, 90) },
  { doc: 'PPD', at: 'transitorio segundo', que: 'Se firman y publican los convenios de colaboración del Protocolo de Protección Docente', plazo: '90 días naturales desde la entrada en vigor', fecha: addCalendarDays(VIG, 90) },
  { doc: 'PPD', at: 'transitorio tercero', que: 'SEyD instala el Comité Técnico y publica integrantes, teléfono operativo, correo y sedes en Chihuahua y Ciudad Juárez', plazo: '120 días hábiles desde la publicación', fecha: addBusinessDays(PUB, 120) },
  { doc: 'PPD', at: 'transitorio cuarto', que: 'Primera jornada de capacitación a operadores, dirección, supervisión y jefaturas, con énfasis en los primeros 30 minutos de una situación de riesgo', plazo: '45 días hábiles desde que se instale el Comité Técnico', nota: 'Depende de la fecha real de instalación' },
  { doc: 'PPD', at: 'transitorio quinto', que: 'Primera evaluación de la operación del sistema por el Comité General', plazo: 'Seis meses desde la entrada en vigor', fecha: '2027-04-18' },
  { doc: 'LAC', at: 'transitorios segundo, tercero y sexto', que: 'SEyD habilita el sistema de captura de expedientes. Servicios Educativos adecúa sus lineamientos. Los anexos estarán en las plataformas al iniciar operaciones', plazo: '180 días naturales desde la entrada en vigor', fecha: addCalendarDays(VIG, 180) },
  { doc: 'LAC', at: 'transitorio cuarto', que: 'Las áreas administrativas armonizan sus manuales de organización y procedimientos', plazo: '180 días hábiles desde la vigencia', fecha: addBusinessDays(VIG, 180) },
  { doc: 'LAC', at: 'transitorio séptimo', que: 'SEyD y Servicios Educativos firman convenios de colaboración con las secciones 42 y 8 del SNTE', plazo: '90 días naturales desde la publicación. Otras entidades, desde la entrada en vigor', fecha: addCalendarDays(PUB, 90) },
];

const HOY = new Date().toISOString().slice(0, 10);

export function Vigencia() {
  return (
    <>
      <Crumb items={[{ label: 'Inicio', to: '/' }, { label: 'Vigencia y plazos' }]} />
      <h1>Vigencia y plazos de implementación</h1>
      <p>
        Los cuatro documentos entran en vigor el día siguiente de su publicación, es decir el 18 de octubre de 2026. Cada uno deja tareas con plazo a la autoridad. Esto no le cambia al plantel lo que debe hacer desde la vigencia, pero explica por qué algunas piezas, como el Comité Técnico o el sistema de expedientes, pueden no estar operando todavía.
      </p>
      <Callout kind="info" title="Lo que sí rige desde el 18 de octubre">
        <p>
          El Protocolo Único abrogó el protocolo de 2021 (Folleto Anexo 71, 4 de septiembre de 2021) y el Marco Local abrogó el Acuerdo 063 de 2015. Los procedimientos iniciados antes de la vigencia siguen con la norma anterior, salvo que el Protocolo Único sea más favorable para niñas, niños y adolescentes. <Src doc="PU" at="transitorios segundo y quinto" /> <Src doc="MLCEC" at="transitorio segundo" />
        </p>
      </Callout>
      <div className="tablewrap">
        <table>
          <thead>
            <tr><th>Documento</th><th>Qué debe ocurrir</th><th>Plazo</th><th>Fecha calculada</th></tr>
          </thead>
          <tbody>
            {FILAS.map((f, i) => (
              <tr key={i}>
                <td><Src doc={f.doc} at={f.at} /></td>
                <td>{f.que}</td>
                <td>{f.plazo}</td>
                <td>
                  {f.fecha ? (
                    <>
                      {formatLong(f.fecha)}
                      <div className="muted">{f.fecha < HOY ? 'Ya pasó' : 'Pendiente'}</div>
                    </>
                  ) : (
                    f.nota
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="muted">
        Las fechas las calcula esta aplicación. En los plazos hábiles solo se excluyen sábados y domingos, así que la fecha real puede ser posterior al descontar los días inhábiles del calendario oficial. El texto no precisa cómo se cuenta el primer día. Confirma con tu autoridad antes de citar una fecha. Si alguna ya pasó, no se sabe desde aquí si la autoridad cumplió, y conviene preguntar a supervisión.
      </p>
    </>
  );
}
