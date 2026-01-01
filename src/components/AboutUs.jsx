import Navbar from './Navbar'

const AboutUs = () => {
  return (
    <>
      <Navbar />
      <div className="about-us-container">
        <h1 className="about-us-title">About Paradise Nursery</h1>
        <div className="about-us-content">
          <p>
            Welcome to Paradise Nursery, your premier destination for beautiful houseplants and gardening supplies. 
            We are passionate about bringing nature into your home and helping you create your own green paradise.
          </p>
          <p>
            Founded with a mission to make plant care accessible to everyone, Paradise Nursery offers a wide 
            selection of healthy, well-cared-for plants that are perfect for both beginners and experienced 
            plant enthusiasts. Our team of horticulturists carefully selects and nurtures each plant to ensure 
            it arrives at your doorstep in perfect condition.
          </p>
          <p>
            At Paradise Nursery, we believe that plants are more than just decorations—they're living companions 
            that improve air quality, reduce stress, and bring joy to any space. Whether you're looking for 
            low-maintenance succulents, vibrant flowering plants, or statement-making tropical varieties, we 
            have something special for every home and office.
          </p>
          <p>
            We are committed to sustainable practices, eco-friendly packaging, and providing expert guidance 
            to help your plants thrive. Thank you for choosing Paradise Nursery as your trusted plant partner!
          </p>
        </div>
      </div>
    </>
  )
}

export default AboutUs

