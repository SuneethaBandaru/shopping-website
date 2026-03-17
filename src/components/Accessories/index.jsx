import base from "../global.module.css";
import styles from "./accessories.module.css";

const Accessories = () => {
  return (
    <div className={`${base.card} ${styles.card}`}>
      <div className={base.content}>
        <h3>Accessories</h3>
        <p>792 items</p>
        <a href="#">SHOP NOW</a>
      </div>
    </div>
  );
};

export default Accessories;