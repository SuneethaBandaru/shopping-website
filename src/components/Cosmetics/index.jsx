import base from "../global.module.css";
import styles from "./cosmetics.module.css";

const Cosmetics = () => {
  return (
    <div className={`${base.card} ${styles.card}`}>
      <div className={base.content}>
        <h3>Cosmetics</h3>
        <p>159 items</p>
        <a href="#">SHOP NOW</a>
      </div>
    </div>
  );
};

export default Cosmetics;