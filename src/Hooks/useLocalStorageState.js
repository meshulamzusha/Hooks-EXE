import { useState } from "react";

export const useLocalStorageState = (key, defaultValue) => {
  const [value, setValue] = useState();

  

  

  return { value, setValue, remove };
};
