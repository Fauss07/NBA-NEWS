import { Link } from "react-router-dom";
import InfoPage from "./InfoPage";

export default function QuienesSomos() {
  return (
    <InfoPage
      titulo="Quiénes somos"
      descripcion="NBA News es un proyecto independiente en español con noticias, resultados, posiciones y guías de la NBA."
      path="/quienes-somos"
    >
      <h2>Un proyecto de básquet en español</h2>
      <p>
        NBA News es un sitio independiente creado para seguir la NBA de forma simple: noticias,
        resultados del día, tabla de posiciones y ficha de los 30 equipos. Además publicamos
        guías para entender la liga, como <Link className="card-link" to="/guia/como-funciona-la-nba">cómo funciona la NBA</Link>.
      </p>
      <h2>De dónde salen los datos</h2>
      <p>
        Las noticias, los resultados y las posiciones se obtienen en vivo de ESPN, y los titulares
        enlazan a la nota original. Las guías y las fichas de equipo son contenido propio.
      </p>
      <h2>Aviso importante</h2>
      <p>
        NBA News no está afiliado, asociado ni respaldado por la NBA ni por ninguno de sus equipos.
        Los nombres y logos de equipos pertenecen a sus respectivos dueños y se muestran solo con fines informativos.
      </p>
    </InfoPage>
  );
}
