import styles from "./chipslist.module.css";
import Chips from "@/components/Chips/Chips.jsx";
import { useEffect, useState } from "react";

export default function ChipsList({ obj, setFilter }) {
  const [activeChips, setActiveChips] = useState([]);

  function onChipsClick(key) {
    setActiveChips((prev) =>
      prev.includes(key)
        ? prev.filter((chKey) => chKey !== key)
        : [...prev, key],
    );
  }

  useEffect(() => {
    setFilter(activeChips);
  }, [activeChips]);

  return (
    <ul className={styles["chips-list"]}>
      {Object.entries(obj).map(([key, value]) => (
        <Chips
          key={key}
          text={value}
          value={key}
          onClick={onChipsClick}
          isActive={activeChips.includes(key)}
        />
      ))}
    </ul>
  );
}
