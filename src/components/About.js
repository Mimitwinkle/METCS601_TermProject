import cotswolds from '../assets/personal_photos/Cotswolds.jpg';
import harp from '../assets/personal_photos/Harp.jpg';
import cookie_swap from '../assets/personal_photos/Cookie_Swap.jpg';

function About() {
  return (
    <main className="container">
      <section className="about-content" id="about">
        <div className="aligned-blurb">
          <h1>About Me</h1>
          <p>
            I'm Kelly! I'm from Miami, FL but now live in Boston, MA. I'm a
            software engineer by trade, but in my free time I enjoy my hobbies,
            which include playing the harp and baking.
          </p>
        </div>
        <img src={cotswolds} alt="Kelly in the Cotswolds" />

        <div className="aligned-blurb">
          <h1>The Harp</h1>
          <p>
            I've played the harp since I was a kid. I love to play soundtrack
            works like "Fairytale" from Shrek, "Ripped Pants" from Spongebob, or
            impressionist pieces like "Clair de Lune" by Debussy. It's something
            that brings me a lot of joy and I hope to continue playing for the
            rest of my life.
          </p>
          <p>
            On the left is a picture of my harp, Persephone. She has 47 strings
            and 7 pedals.
          </p>
        </div>
        <img src={harp} alt="Harp" />

        <div className="aligned-blurb">
          <h1>Baking</h1>
          <p>
            I also love to bake, and I don't often make the same recipe twice. I
            enjoy experimenting with new flavor combinations and learning
            different techniques. There are lots of baking events in Boston, too
            - last October, I participated in Flour Bakery's cookie swap event,
            where I exchanged cookies with dozens of other hobby bakers.
          </p>
        </div>
        <img src={cookie_swap} alt="Cookie Swap" />
      </section>
    </main>
  );
}

export default About;
