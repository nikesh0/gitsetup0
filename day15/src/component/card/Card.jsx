import React from "react";
import styles from "./Card.module.css";

const Card = ({ data }) => {
  return (
    <div className={styles.card}>
      <h1 className={styles.cardtitle}>{data.name}</h1>
      <h3 className={styles.cardEmail}>{data.email}</h3>
      <p className={styles.cardReview}>{data.review}</p>
      <p className={styles.cardRating}>{data.rating}</p>
    </div>
  );
};

export default Card;
