import styles from "./FilterBar.module.css";

export type FilterType = "all" | "todo" | "in-progress" | "done";

interface Props {
  currentFilter: FilterType;
  onChange: (filter: FilterType) => void;
}

export const FilterBar: React.FC<Props> = ({ currentFilter, onChange }) => {
  const filters: FilterType[] = ["all", "todo", "in-progress", "done"];

  return (
    <div className={styles.filterBar}>
      {filters.map(f => (
        <button
          key={f}
          className={`${styles.filterButton} ${currentFilter === f ? styles.activeFilter : ""}`}
          onClick={() => onChange(f)}
        >
          {f === "all" ? "All" : f.replace("-", " ").replace(/\b\w/g, c => c.toUpperCase())}
        </button>
      ))}
    </div>
  );
};
