import React, { useState, useEffect } from "react";
import { fetchPhotos } from "../api/photosApi";

const Gallery = () => {
  const [photos, setPhotos] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);

    fetchPhotos(page, 4).then((data) => {
      setPhotos(data);
      setLoading(false);
    });
  }, [page]);

  return (
    <div style={styles.container}>
      <h1>Галерея</h1>

      {loading && <p>Завантаження...</p>}

      <div style={styles.grid}>
        {photos.map((photo) => (
          <div key={photo.id} style={styles.card}>
            <img src={photo.download_url} alt="" style={styles.img} />
            <p>{photo.author}</p>
          </div>
        ))}
      </div>

      <div style={styles.buttons}>
        <button
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
        >
          Попередні
        </button>

        <span>Сторінка: {page}</span>

        <button onClick={() => setPage(page + 1)}>
          Наступні
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    textAlign: "center",
    padding: "20px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "20px",
    marginTop: "20px",
  },
  card: {
    background: "#f5f5f5",
    padding: "10px",
    borderRadius: "10px",
  },
  img: {
    width: "100%",
    height: "200px",
    objectFit: "cover",
  },
  buttons: {
    marginTop: "20px",
    display: "flex",
    justifyContent: "center",
    gap: "15px",
  },
};

export default Gallery;