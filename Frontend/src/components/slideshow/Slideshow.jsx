import styles from "./Slideshow.module.css";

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
        {/* Slide 1 */}
        <div className="carousel-item active" data-bs-interval="3000">
          <img
            src="/images/wsbj.webp"
            className={`d-block w-100 ${styles.carouselImg}`}
            alt="Baseball"
          />
          <div className="carousel-caption d-none d-md-block">
            <h2 className={styles.captionText2}>
              NEW WORLD SERIES CHAMPION HATS
            </h2>
          </div>
        </div>

        {/* Slide 2 */}
        <div className="carousel-item" data-bs-interval="3000">
          <img
            src="/images/bte.webp"
            className={`d-block w-100 ${styles.carouselImg}`}
            alt="football"
          />
          <div className="carousel-caption d-none d-md-block">
            <h2 className={styles.captionText2}>CHECK OUT OUR TRAINING EQUIPMENT!</h2>
          </div>
        </div>

        {/* Slide 3 */}
        <div className="carousel-item" data-bs-interval="3000">
          <img
            src="/images/taf.webp"
            className={`d-block w-100 ${styles.carouselImg}`}
            alt="Boxing"
          />
          <div className="carousel-caption d-none d-md-block">
            <h2 className={styles.captionText}>RUNNING SHOE SALE! UP TO 40% OFF!!</h2>
          </div>
        </div>
      </div>

      <button
        className={`carousel-control-prev ${styles.controlPrev}`}
        type="button"
        data-bs-target="#slideshow"
        data-bs-slide="prev"
      >
        <span
          className={`carousel-control-prev-icon ${styles.iconOverride}`}
        />
        <span className="visually-hidden">Previous</span>
      </button>

      <button
        className={`carousel-control-next ${styles.controlNext}`}
        type="button"
        data-bs-target="#slideshow"
        data-bs-slide="next"
      >
        <span
          className={`carousel-control-next-icon ${styles.iconOverride}`}
        />
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  );
};

export default Slideshow;
