import { useEffect, useState } from "react";

export default function useDelayedFlag(active, delay = 250) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!active) {
      setVisible(false);
      return;
    }

    const timeout = setTimeout(() => setVisible(true), delay);

    return () => clearTimeout(timeout);
  }, [active, delay]);

  return visible;
}
