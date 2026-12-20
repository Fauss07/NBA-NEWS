import { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import equipos from "../data/Equipos";
import slugify from "../utils/slug";
import { nombreCorto } from "../utils/favoritos";
import TeamLogo from "./TeamLogo";
import SectionHeader from "./SectionHeader";
import useSeo from "../seo/useSeo";
import { getPosiciones } from "../services/espn";

export default function Comparador() {
  useSeo({
    title: "Comparador de equipos de la NBA",
    description: "Compará dos equipos de la NBA lado a lado: conferencia, división, año de fundación, récord y racha actual.",
    path: "/comparar"
  });

  const [params, setParams] = useSearchParams();
  const sa = params.get("a") || slugify(equipos[0].nombre);
  const sb = params.get("b") || slugify(equipos[1].nombre);
  const A = equipos.find(e => slugify(e.nombre) === sa) || equipos[0];
  const B = equipos.find(e => slugify(e.nombre) === sb) || equipos[1];
  const [tablas, setTablas] = useState(null);

  useEffect(() => { getPosiciones().then(setTablas).catch(() => setTablas(null)); }, []);

  const cambiar = (clave, valor) => setParams({ a: slugify(A.nombre), b: slugify(B.nombre), [clave]: valor }, { replace: true });

  // Busca el registro actual del equipo en la tabla de posiciones
  const datos = (eq) => {
    if (!tablas) return null;
    const t = tablas.find(x => x.nombre === eq.conferencia);
    const i = t?.filas.findIndex(f => f.nombre?.toLowerCase().includes(nombreCorto(eq.nombre).toLowerCase()));
    return i >= 0 ? { ...t.filas[i], puesto: i + 1 } : null;
  };
  const dA = datos(A), dB = datos(B);

  const filas = [
    ["Ciudad", A.ciudad, B.ciudad],
    ["Conferencia", A.conferencia, B.conferencia],
    ["División", A.division, B.division],
    ["Fundación", A.fundacion, B.fundacion],
    ["Récord (G-P)", dA ? `${dA.g}-${dA.p}` : "–", dB ? `${dB.g}-${dB.p}` : "–"],
    ["% de victorias", dA?.pctTxt ?? "–", dB?.pctTxt ?? "–", dA && dB ? (dA.pct > dB.pct ? 0 : dB.pct > dA.pct ? 1 : -1) : -1],
    ["Puesto en su conferencia", dA ? `${dA.puesto}.º` : "–", dB ? `${dB.puesto}.º` : "–"],
    ["Racha", dA?.racha ?? "–", dB?.racha ?? "–"]
  ];

  const mismo = A.nombre === B.nombre
    ? "Elegiste el mismo equipo dos veces."
    : A.division === B.division
      ? `Son rivales de división: ambos juegan en la División ${A.division}.`
      : A.conferencia === B.conferencia
        ? `Juegan en la misma conferencia (${A.conferencia}), pero en divisiones distintas.`
        : "Juegan en conferencias distintas, así que solo se enfrentan en la temporada regular o en las Finales.";

  const Selector = ({ valor, clave, etiqueta }) => (
    <label className="cmp-select">
      <span className="sr-only">{etiqueta}</span>
      <select className="field" value={slugify(valor.nombre)} onChange={e => cambiar(clave, e.target.value)}>
        {equipos.map(e => <option key={e.nombre} value={slugify(e.nombre)}>{e.nombre}</option>)}
      </select>
    </label>
  );

  return (
    <>
      <SectionHeader title="Comparador de equipos" subtitle="Elegí dos equipos y mirá cómo se comparan" />
      <div className="cmp-head">
        {[[A, "a", "Equipo 1"], [B, "b", "Equipo 2"]].map(([eq, clave, et]) => (
          <div key={clave} className="cmp-col" style={{ "--team": eq.color }}>
            <TeamLogo equipo={eq} className="cmp-logo" alt={`Logo de ${eq.nombre}`} />
            <Selector valor={eq} clave={clave} etiqueta={et} />
            <Link className="card-link" to={`/equipos/${slugify(eq.nombre)}`}>Ver ficha →</Link>
          </div>
        ))}
      </div>
      <div className="table-wrap">
        <table className="standings cmp-table">
          <thead><tr><th>Dato</th><th>{A.nombre}</th><th>{B.nombre}</th></tr></thead>
          <tbody>
            {filas.map(([d, x, y, mejor]) => (
              <tr key={d}>
                <td>{d}</td>
                <td className={mejor === 0 ? "mejor" : ""}>{x}</td>
                <td className={mejor === 1 ? "mejor" : ""}>{y}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="section-sub" style={{ marginTop: "1rem" }}>{mismo}</p>
    </>
  );
}
