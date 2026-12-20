import InfoPage from "./InfoPage";

export default function Privacidad() {
  return (
    <InfoPage
      titulo="Política de privacidad"
      descripcion="Qué datos usa NBA News, qué guarda en tu navegador y cómo tratamos la información de los visitantes."
      path="/privacidad"
    >
      <p>Última actualización: diciembre de 2026.</p>
      <h2>Datos que recopilamos</h2>
      <p>
        NBA News no te pide registro ni datos personales. El servicio de hosting (Netlify) puede
        registrar datos técnicos de cada visita, como la dirección IP, el navegador y las páginas
        solicitadas, para el funcionamiento y la seguridad del sitio.
      </p>
      <h2>Información guardada en tu navegador</h2>
      <p>
        Guardamos en tu propio dispositivo (almacenamiento local) el historial de búsquedas de
        noticias. Esa información no se envía a nuestros servidores y podés borrarla desde el
        botón “Limpiar” del buscador o desde los ajustes de tu navegador.
      </p>
      <h2>Servicios de terceros</h2>
      <p>
        El sitio carga datos desde ESPN y tipografías desde Google Fonts, por lo que esos servicios
        pueden recibir tu dirección IP al cargar la página. Si en el futuro se incorpora publicidad
        (por ejemplo, Google AdSense), se actualizará esta política para informar el uso de cookies
        y cómo gestionarlas.
      </p>
      <h2>Enlaces externos</h2>
      <p>
        Las noticias enlazan a sitios de terceros. No controlamos su contenido ni sus políticas de privacidad.
      </p>
      <h2>Contacto</h2>
      <p>Si tenés dudas sobre esta política, escribinos desde la página de Contacto.</p>
    </InfoPage>
  );
}
