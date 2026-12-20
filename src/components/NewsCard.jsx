import React from 'react'
import { capitalize } from "../utils/capitalize";

function hace(fecha) {
  if (!fecha) return "";
  const min = Math.max(1, Math.round((Date.now() - new Date(fecha)) / 60000));
  if (min < 60) return `hace ${min} min`;
  if (min < 1440) return `hace ${Math.round(min / 60)} h`;
  return `hace ${Math.round(min / 1440)} d`;
}

const NewsCard = ({noticia}) => {
    const {title,description,url,source,urlToImage,publishedAt,lang} = noticia;
    // Si el resumen repite el titular, no lo mostramos
    const limpio = (t = "") => t.toLowerCase().replace(/[^a-z0-9áéíóúñü ]/gi, "").replace(/\s+/g, " ").trim();
    const resumenUtil = description && !limpio(title).startsWith(limpio(description)) && !limpio(description).startsWith(limpio(title)) ? description : "";
    const logo = source?.name || "NBA"
  return (
    <article className='Cards'>
      {urlToImage && (
        <div className="card-media">
          <img src={urlToImage} alt={title} loading="lazy" />
        </div>
      )}
      <div className="card-body">
        <div className="card-top">
          <span className="tag">{capitalize(logo)}</span>
          <time className="card-time">{hace(publishedAt)}</time>
        </div>
        <h2 lang={lang}>{capitalize(title)}</h2>
        {resumenUtil && <p lang={lang}>{capitalize(resumenUtil)}</p>}
        <a className="card-link"
          href={url}
          target='_blank'
          rel='noopener noreferrer'
        >
          Leer más <span aria-hidden="true">→</span>
        </a>
      </div>
    </article>
  )
}

export default NewsCard
