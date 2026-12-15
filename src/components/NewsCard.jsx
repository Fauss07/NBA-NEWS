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
    const {title,description,url,source,urlToImage,publishedAt} = noticia;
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
        <h3>{capitalize(title)}</h3>
        {description && <p>{capitalize(description)}</p>}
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
