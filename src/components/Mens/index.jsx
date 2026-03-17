import base from "../global.module.css";
import styles from "./mens.module.css";

const Mens = () => {
  return (
    <div className={`${base.card} ${styles.card}`}>
      <div className={base.content}>
        <h3>Men's fashion</h3>
        <p>358 items</p>
        <a href="#">SHOP NOW</a>
      </div>
    </div>
  );
};

export default Mens;