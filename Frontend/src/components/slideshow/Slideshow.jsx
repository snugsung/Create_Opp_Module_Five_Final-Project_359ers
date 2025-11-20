const Slideshow = () => {
  return (
    <div
      id="slideshow"
      className="carousel slide"
      data-bs-ride="carousel"   
    >
      <div className="carousel-inner">
        <div className="carousel-item active" data-bs-interval="3000">
          <div
            className="d-flex justify-content-center align-items-center w-100"
            style={{ height: '300px', backgroundColor: 'black', color: 'white' }}
          >
            <h2>example1</h2>
          </div>
        </div>

        <div className="carousel-item" data-bs-interval="3000">
          <div
            className="d-flex justify-content-center align-items-center w-100"
            style={{ height: '300px', backgroundColor: 'black', color: 'white' }}
          >
            <h2>example2</h2>
          </div>
        </div>

        <div className="carousel-item" data-bs-interval="3000">
          <div
            className="d-flex justify-content-center align-items-center w-100"
            style={{ height: '300px', backgroundColor: 'black', color: 'white' }}
          >
            <h2>example3</h2>
          </div>
        </div>
      </div>

      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#slideshow"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>

      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#slideshow"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  );
};

export default Slideshow;
