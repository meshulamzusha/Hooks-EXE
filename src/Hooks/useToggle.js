import { useState } from "react";

export const useToggle = () => {
  const [value, setValue] = useState(false);
  const toggle = () => {
    setValue(!value)
  };

  const setTrue = () => {
    setValue(true);
  };
  const setFalse = () => {
    setValue(false);
  };

  return { value, toggle, setTrue, setFalse };
};
