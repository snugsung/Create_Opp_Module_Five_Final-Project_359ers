import styles from "./Slideshow.module.css";
import baseball2 from "../../assets/images/baseball2.webp";
import boxingwomens2 from "../../assets/images/boxing-womens2.webp";
import hockey2 from "../../assets/images/hockey2.webp";

const Slideshow = () => {
  return (
    <div
      id="slideshow"
      className="carousel slide"
      data-bs-ride="carousel"   
    >
      <div className="carousel-indicators">
        <button
          type="button"
          data-bs-target="#slideshow"
          data-bs-slide-to="0"
          className="active"
          aria-current="true"
          aria-label="Slide 1"
        ></button>
       
        <button
          type="button"
          data-bs-target="#slideshow"
          data-bs-slide-to="1"
          aria-label="Slide 2"
        ></button> 
        
        <button
          type="button"
          data-bs-target="#slideshow"
          data-bs-slide-to="2"
          aria-label="Slide 3"
        ></button>   
      </div>

      <div className="carousel-inner">

        <div className="carousel-item active" data-bs-interval="3000">
          <img
            src={baseball2}
            className={`"d-block w-100" ${styles.carouselImg}`}
            alt="Baseball"
          />
          <div className="carousel-caption d-none d-md-block">
            <h2 className={styles.captionText}>Sale on bats! Up to 40% off!!</h2>
          </div>
        </div>

      <div className="carousel-item" data-bs-interval="3000">
        <img
            src={hockey2}
            className={`"d-block w-20" ${styles.carouselImg}`}
            alt="Hockey"
          />
          <div className={`carousel-caption d-none d-md-block ${styles.captionTop}`}>
            <h2 className={styles.captionText}>Popular Hockey Sticks!</h2>
          </div>
        </div>

        <div className="carousel-item" data-bs-interval="3000">
        <img
            src={boxingwomens2}
            className={`"d-block w-20" ${styles.carouselImg}`}
            alt="Boxing"
          />
          <div className="carousel-caption d-none d-md-block">
            <h2 className={styles.captionText}>New Boxing Gloves!!</h2>
          </div>
          </div>
      </div>

      <button
        className={`carousel-control-prev ${styles.controlPrev}`}
        type="button"
        data-bs-target="#slideshow"
        data-bs-slide="prev"
      >
        <span className={`carousel-control-prev-icon ${styles.iconOverride}`}/>
        <span className="visually-hidden">Previous</span>
      </button>

      <button
        className={`carousel-control-next ${styles.controlNext}`}
        type="button"
        data-bs-target="#slideshow"
        data-bs-slide="next"
      >
        <span className={`carousel-control-next-icon ${styles.iconOverride}`}/>
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  );
};

export default Slideshow;