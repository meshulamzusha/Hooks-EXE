import { useState } from "react";

export const useCounter = (initial) => {
  const [value, setValue] = useState(initial);

  const inc = () => {
    setValue(value + 1)
  };

  const dec = () => {
    setValue(value - 1)
  };

  const reset = () => {
    setValue(initial);
  };

  return { value, inc, dec, reset };
};
