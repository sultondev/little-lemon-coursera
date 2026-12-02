import Photo from '../../components/Photo'
import { photos } from '../../data/photos'
import './About.css'

function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container about__inner">
        <div className="about__copy">
          <p className="eyebrow">Our story</p>
          <h2 id="about-title" className="h1 about__title">
            Two brothers, <br className="about__break" />
            one family table
          </h2>
          <p className="lead">
            Little Lemon opened in 1995 when brothers Mario and Adrian brought their grandmother's recipes from
            the Mediterranean coast to Chicago's North Side.
          </p>
          <p className="about__more">
            Mario cooks; Adrian runs the room. Thirty years on, the menu still follows the seasons, the bread is
            still baked each morning, and families who came for first birthdays now bring their own kids.
          </p>
        </div>
        <div className="about__media">
          <Photo
            label="Mario & Adrian in the kitchen"
            image={photos.kitchen}
            ratio="4 / 5"
            sizes="(min-width: 1024px) 340px, 50vw"
            className="about__photo about__photo--back"
          />
          <Photo
            label="dining room, evening"
            image={photos.diningEvening}
            ratio="4 / 5"
            tone="peach"
            sizes="(min-width: 1024px) 340px, 50vw"
            className="about__photo about__photo--front"
          />
        </div>
      </div>
    </section>
  )
}

export default About
