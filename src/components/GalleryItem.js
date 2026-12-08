import { Link, useParams } from 'react-router-dom';
import { photos } from './Gallery';

function GalleryItem() {
  const { photoId } = useParams();
  const photo = photos.find((item) => item.id === photoId);

  if (!photo) {
    return (
      <main className="container">
        <section className="gallery-item">
          <h1>Photo not found</h1>
          <Link className="gallery-back-link" to="/gallery">
            <span className="back-arrow" aria-hidden="true">
              ←
            </span>
            Back to Gallery
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="container">
      <section className="gallery-item">
        <h1>{photo.title}</h1>
        <Link className="gallery-back-link" to="/gallery">
          <span className="back-arrow" aria-hidden="true">
            ←
          </span>
          Back to Gallery
        </Link>
        <img className="gallery-item-image" src={photo.image} alt={photo.alt} />
      </section>
    </main>
  );
}

export default GalleryItem;
