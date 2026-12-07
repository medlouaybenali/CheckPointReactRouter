function Hero() {
  return (
    <section className="cine-hero">
      <div className="container">
        <div className="hero-content">
          <h1>
            YOUR NEXT FAVORITE
            <span className="text-danger"> MOVIE AWAITS.</span>
          </h1>
          <p className="hero-description"></p>
          <a href="#collection" className="btn btn-danger">
            EXPLORE COLLECTION
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
