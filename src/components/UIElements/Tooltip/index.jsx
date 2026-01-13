import { useState } from "react";
import styles from "./tooltip.module.scss";

const Tooltip = ({ children, content, offset = {} }) => {
  const [visible, setVisible] = useState(false);

  const { top, left, right, bottom, x, y } = offset;

  const style = {
    ...(top !== undefined && { top }),
    ...(left !== undefined && { left }),
    ...(right !== undefined && { right }),
    ...(bottom !== undefined && { bottom }),
    ...(x !== undefined && { left: x }),
    ...(y !== undefined && { top: y }),
  };

  return (
    <span
      className={styles.wrapper}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children}

      {visible && (
        <span className={styles.tooltip} style={style}>
          {content}
        </span>
      )}
    </span>
  );
};

export default Tooltip;
