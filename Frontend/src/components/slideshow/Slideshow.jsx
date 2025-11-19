
const Slideshow = () => {
    return (
<div id="slideshow" className="carousel slide" data-bs-ride="carousel" data-bs-target="slideshow">
  <div className="carousel-inner">

    <div className="carousel-item active" data-bs-interval="3000">
      <div className="d-flex justify-content-center align-items-center w-100" 
            style={{height: "300px", backgroundColor: "black", color: "white"}}>
            <h2>example1</h2>
            </div>
    </div>

    <div className="carousel-item" data-bs-interval="3000">
      <div className="d-flex justify-content-center align-items-center w-100" 
            style={{height: "300px", backgroundColor: "black", color: "white"}}>
            <h2>example2</h2>
            </div>
    </div>

    <div className="carousel-item" data-bs-interval="3000">
      <div className="d-flex justify-content-center align-items-center w-100" 
            style={{height: "300px", backgroundColor: "black", color: "white"}}>
            <h2>example3</h2>
            </div>
    </div>
  </div>
</div>
);
};
export default Slideshow