import styles from "./recipecard.module.css";

export default function RecipeCard({ img, title, onClick, ref }) {
  return (
    <div className={styles["recipe-card"]} onClick={onClick} ref={ref}>
      <img
        alt={title}
        src={img + "/medium"}
        className={styles["recipe-card__image"]}
      />
      <h3>{title}</h3>
      <div className={styles["recipe-card__button"]}>
        <p>
          Готовить
          <svg
            width="14"
            height="12"
            viewBox="0 0 14 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M13.707 6.70628C14.0977 6.31564 14.0977 5.68123 13.707 5.29058L8.70674 0.2903C8.31609 -0.100347 7.68168 -0.100347 7.29103 0.2903C6.90038 0.680946 6.90038 1.31536 7.29103 1.706L10.5881 4.99994H1.00006C0.4469 4.99994 0 5.44684 0 5.99999C0 6.55315 0.4469 7.00005 1.00006 7.00005H10.585L7.29416 10.294C6.90351 10.6846 6.90351 11.319 7.29416 11.7097C7.6848 12.1003 8.31921 12.1003 8.70986 11.7097L13.7101 6.70941L13.707 6.70628Z"
              fill="#14AF51"
            />
          </svg>
        </p>
      </div>
    </div>
  );
}
