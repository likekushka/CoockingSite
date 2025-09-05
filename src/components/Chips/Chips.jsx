import styles from "./chips.module.css";

export default function Chips({ value, text, onClick, isActive = false }) {
  return (
    <button
      className={styles["chips"] + " " + (isActive ? styles["active"] : "")}
      onClick={() => {
        onClick && onClick(value);
      }}
    >
      {text}
    </button>
  );
}
