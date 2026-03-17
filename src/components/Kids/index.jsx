import base from "../global.module.css";
import styles from "./kids.module.css";

const Kids = () => {
  return (
    <div className={`${base.card} ${styles.card}`}>
      <div className={base.content}>
        <h3>Kid's fashion</h3>
        <p>273 items</p>
        <a href="#">SHOP NOW</a>
      </div>
    </div>
  );
};

export default Kids;