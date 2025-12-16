import React, { useState } from "react";

interface ModalProps {
  /*  label: string;
  gestioneModale?: () => void; */
}

function Modal(props: ModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  /*   const { label, gestioneModale } = props; */
  return (
    <div>
      {isOpen === true && (
        <div>
          Modale
          <button>cliccca</button>
        </div>
      )}
    </div>
  );
}

export default Modal;
