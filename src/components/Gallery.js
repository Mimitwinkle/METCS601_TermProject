import { Link } from 'react-router-dom';
import victorias from '../assets/biscuits_and_gravy/Victorias.jpg';
import home from '../assets/biscuits_and_gravy/Home.jpg';
import hunters from '../assets/biscuits_and_gravy/Hunters.jpg';
import barissica from '../assets/biscuits_and_gravy/Barissica.jpg';
import charlies from '../assets/biscuits_and_gravy/Charlies.jpg';
import reunionBbq from '../assets/biscuits_and_gravy/Reunion_BBQ.jpg';

export const photos = [
  {
    id: 'barissica',
    title: 'Barissica',
    image: barissica,
    alt: 'Biscuits and gravy at Barissica',
  },
  {
    id: 'charlies-sandwich-shop',
    title: "Charlie's Sandwich Shop",
    image: charlies,
    alt: "Biscuits and gravy at Charlie's Sandwich Shop",
  },
  {
    id: 'reunion-bbq',
    title: 'Reunion BBQ',
    image: reunionBbq,
    alt: 'Biscuits and gravy at Reunion BBQ',
  },
  {
    id: 'victorias-diner',
    title: "Victoria's Diner",
    image: victorias,
    alt: "Biscuits and gravy at Victoria's Diner",
  },
  {
    id: 'hunters',
    title: "Hunter's",
    image: hunters,
    alt: "Biscuits and gravy at Hunter's",
  },
  {
    id: 'home',
    title: 'Home',
    image: home,
    alt: 'Biscuits and gravy at home',
  },
];

function Gallery() {
  return (
    <main className="container">
      <section className="photos" id="gallery">
        <h2>Biscuits and Gravy Gallery</h2>
        <p>This is probably not the gallery you were expecting...</p>
        <p>
          One of my hobbies is trying biscuits and gravy wherever I can. My
          friends and I go on B&G outings and record our findings in an
          dedicated Instagram account:<br></br>
          <a
            className="instagram-link"
            href="https://www.instagram.com/biscuits.and.gravy5942"
            target="_blank"
            rel="noopener noreferrer"
          >
            @biscuits.and.gravy5942
            <span className="new-tab-indicator">
              <span aria-hidden="true">↗ </span>
              opens in a new tab
            </span>
          </a>
        </p>
        <div className="photo-grid">
          {photos.map((photo) => (
            <figure key={photo.id}>
              <Link to={`/gallery/${photo.id}`}>
                <img src={photo.image} alt={photo.alt} />
              </Link>
              <figcaption>{photo.title}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Gallery;
