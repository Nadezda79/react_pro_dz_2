import { useState } from "react";
import styles from "./Counter.module.css";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className={styles.counterBox}>
      <div className={styles.counterTitle}>Counter App</div>

      <div className={styles.counterValue}>{count}</div>

      <div className={styles.buttons}>
        <button
          className={`${styles.button} ${styles.increment}`}
          onClick={() => setCount(count + 1)}
        >
          +1
        </button>

        <button
          className={`${styles.button} ${styles.decrement}`}
          onClick={() => {
            if (count > 0) setCount(count - 1);
          }}
        >
          -1
        </button>

        <button
          className={`${styles.button} ${styles.reset}`}
          onClick={() => setCount(0)}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default Counter;