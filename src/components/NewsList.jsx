import React from 'react'
import NewsCard from './NewsCard'

const NewsList = ({noticias}) => {
  if (noticias.length === 0) {
    return (
      <div className="empty-state">
        <strong>No encontramos noticias</strong>
        Probá con otra búsqueda.
      </div>
    );
  }

  return (
    <ul className='news-grid'>
      {noticias.map((noticia) => (
        //lo envuelvo en un li por que sino no se renderiza al cambiar de seccion
        <li key = {noticia.url}>
          <NewsCard noticia={noticia}/>
        </li>
      ))}
    </ul>
  );
}

export default NewsList
