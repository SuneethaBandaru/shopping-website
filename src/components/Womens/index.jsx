import base from "../global.module.css";
import styles from "./womens.module.css";

const Women = () => {
  return (
    <div className={`${base.card} ${styles.card}`}>
      <div className={base.content}>
        <h3>Women's fashion</h3>
        <p>
          Sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.
        </p>
        <a href="#">SHOP NOW</a>
      </div>
    </div>
  );
};

export default Women;