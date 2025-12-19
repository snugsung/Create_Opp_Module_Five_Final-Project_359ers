import { Link } from "react-router-dom";
import styles from "./Banner.module.css";

const CollectionBanner = () => {
    return (
        <section className={styles.banner}>
            {/* LEFT HALF */}
            <Link to="/collection/gifts" className={styles.half}>
            <img 
            src="/images/gifttree.webp"
            alt="Left collection banner"
            className={styles.image}
            />

            <div className={styles.overlay}>
                <h2 className={styles.headline}>Happy Holidays!</h2>
                <p className={styles.subtext}>See our great gift ideas</p>
            </div>
            </Link>

            {/* RIGHT HALF */}
            <Link to="/collection/winter" className={styles.half}>
            <img
            src="/images/coll1.webp"
            alt="Right collection banner"
            className={styles.image}
            />

            <div className={styles.overlay}>
                <h2 className={styles.headline}>Winter Sports</h2>
                <p className={styles.subtext}>Here are our best sellers</p>
            </div>
            </Link>

        </section>
    );
};

export default CollectionBanner;