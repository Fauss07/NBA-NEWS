import InfoPage from "./InfoPage";
import { CONTACT_EMAIL } from "../seo/site";

export default function Contacto() {
  return (
    <InfoPage
      titulo="Contacto"
      descripcion="Escribinos para sugerencias, correcciones o consultas sobre NBA News."
      path="/contacto"
    >
      <p>
        ¿Encontraste un error, tenés una sugerencia o querés consultarnos algo? Escribinos y
        te respondemos lo antes posible.
      </p>
      <p>
        Email: <a className="card-link" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </p>
    </InfoPage>
  );
}
