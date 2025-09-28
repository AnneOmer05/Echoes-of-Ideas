import { motion } from "framer-motion";
import styles from "./Card.module.css";

function Card({ post }) {
  return (
    <motion.div
      className={styles.container}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <img src={post.image} className={styles.cardImage} alt={post.title} />
      <div className={styles.textContainer}>
        <div className={styles.titleContainer}>
          <p className={styles.title}>{post.title}</p>
          <p className={styles.category}>{post.category}</p>
        </div>
        <div className={styles.description}>{post.description}</div>
        <div className={styles.date}>{post.date}</div>
      </div>
    </motion.div>
  );
}

export default Card;
