import profile from "../assets/profile.jpg";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">

        <div className="hero-text">
          <h1>Taif Tanjil Srabon</h1>
          <p>
            Software Engineer | React Developer | Machine Learning Enthusiast | Sports Analyst
          </p>
        </div>

        <div className="hero-image">
          <img src={profile} alt="Taif Srabon" />
        </div>

      </div>
    </section>
  );
}

export default Hero;