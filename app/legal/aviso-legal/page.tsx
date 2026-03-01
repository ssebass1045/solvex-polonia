import LegalContent from "@/components/LegalContent";

export default function AvisoLegalPage() {
  return (
    <LegalContent 
      title="Aviso Legal" 
      lastUpdated="3 de enero de 2026"
    >
      <h2>1. Información General</h2>
      <p>
        <strong>Denominación social:</strong> Solvex Global S.A.S.<br />
        <strong>Nombre comercial:</strong> Vamos a Polonia<br />
        <strong>NIT:</strong> 901.234.567-8<br />
        <strong>Dirección:</strong> Carrera 51 #51-17, EDIFICIO HENRY, OFICINA 303, TERCER PISO, Medellín, Colombia<br />
        <strong>Email:</strong> info@solvexamerica.com<br />
        <strong>Teléfono/WhatsApp:</strong> +1 (978) 387-8325<br />
        <strong>Actividad:</strong> Intermediación en procesos migratorios hacia Polonia
      </p>

      <h2>2. Condiciones de Uso</h2>
      <p>
        El acceso y uso de este sitio web atribuye la condición de usuario e implica 
        la aceptación plena y sin reservas de todas las disposiciones incluidas en este Aviso Legal.
      </p>

      <h2>3. Propiedad Intelectual e Industrial</h2>
      <p>
        Todos los contenidos de este sitio web, incluyendo textos, imágenes, gráficos, 
        logotipos, iconos, software y cualquier otro material, son propiedad de Solvex Global 
        o de sus licenciantes y están protegidos por las leyes de propiedad intelectual e industrial.
      </p>

      <h2>4. Limitación de Responsabilidad</h2>
      <p>
        Solvex Global no se hace responsable de:
      </p>
      <ul>
        <li>Daños y perjuicios de cualquier naturaleza que puedan derivarse del uso de los contenidos</li>
        <li>La falta de disponibilidad o continuidad del funcionamiento del sitio web</li>
        <li>Errores u omisiones en los contenidos</li>
        <li>La transmisión de virus o programas maliciosos a través de los contenidos</li>
        <li>El uso ilícito, negligente, fraudulento o contrario a este Aviso Legal</li>
      </ul>

      <h2>5. Enlaces a Terceros</h2>
      <p>
        Este sitio web puede contener enlaces a sitios web de terceros. Solvex Global no 
        asume responsabilidad alguna por el contenido, informaciones o servicios que 
        puedan aparecer en dichos sitios.
      </p>

      <h2>6. Legislación Aplicable y Jurisdicción</h2>
      <p>
        Este Aviso Legal se rige por la legislación colombiana. Para la resolución de 
        cualquier controversia que pudiera derivarse del uso de este sitio web, las 
        partes se someten a los juzgados y tribunales de Medellín, Colombia.
      </p>

      <h2>7. Modificaciones</h2>
      <p>
        Solvex Global se reserva el derecho de modificar este Aviso Legal en cualquier 
        momento. Las modificaciones entrarán en vigor a partir de su publicación en el sitio web.
      </p>

      <h2>8. Protección de Datos</h2>
      <p>
        Para información sobre el tratamiento de datos personales, consulte nuestra 
        <a href="/legal/privacidad" className="text-solvex-cyan hover:underline ml-1">
          Política de Privacidad
        </a>.
      </p>

      <h2>9. Información del Servicio</h2>
      <p>
        Solvex Global actúa como intermediario en procesos migratorios hacia Polonia. 
        No somos una entidad gubernamental ni tenemos autoridad para aprobar permisos 
        de trabajo. Nuestro servicio consiste en asesorar y gestionar la documentación 
        necesaria ante las autoridades competentes.
      </p>
    </LegalContent>
  );
}