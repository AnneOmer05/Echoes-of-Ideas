import React from "react";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <div className={styles.container}>
      <div className={styles.left}>
        <h1 className={styles.title}>Echoes of Ideas</h1>
        <p className={styles.subtitle}>
          A space where thoughts, stories, and experiments find their voice —
          reflections on life, learning, and everything in between
        </p>
      </div>

      <div className={styles.right}>
        <img src="./laptopPic.png" className={styles.image} />
      </div>
    </div>
  );
}
