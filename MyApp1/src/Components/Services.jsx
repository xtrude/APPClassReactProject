import Card from './Card'
import './Services.css'

import Landscape from '../assets/Landscape.jpg'
import Animal1 from '../assets/Animal1.jpg'
import Animal2 from '../assets/Animal2.jpg'

export default function Services() {
  return (
    <section className="services">

      <h2>View our Services</h2>

      <div className="cardContainer">

        <Card
          image={Landscape}
          title="Site Seeing"
          description="Capture the beauty of nature"
        />

        <Card
          image={Animal1}
          title="Animal Photography"
          description="Document the wonders of wildlife"
        />

        <Card
          image={Animal2}
          title="Guided Tours"
          description="Explore the wild on a guided game drive"
        />

      </div>

    </section>
  )
}