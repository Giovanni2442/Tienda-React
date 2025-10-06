import { useState  } from "react";

export const useModal = (initialValue = false) =>{
  const [isOpen,setIsOpen] = useState(initialValue);

  const openMdl = () => setIsOpen(true);
  const closeMdl = () => setIsOpen(false);

  return [isOpen,openMdl,closeMdl];
};