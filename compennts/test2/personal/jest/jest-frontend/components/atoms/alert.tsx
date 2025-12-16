export const SuccessAlert = () => {
  return (
    <div className="font-medium">
      <p className="text-black font-semibold">Yeah 🎉</p>
      <p className="text-grey-dark">Operazione avvenuta con successo.</p>
    </div>
  );
};

export const ErrorAlert = () => {
  return (
    <div className="font-medium">
      <p className="text-black font-semibold">Ops 🙁</p>
      <p className="text-grey-dark">Si è verificato un errore!</p>
    </div>
  );
};

export const YearSuccessAlert = () => {
  return (
    <div className="font-medium">
      <p className="text-black font-semibold">Yeah 🎉</p>
      <p className="text-grey-dark">Anno cambiato con successo.</p>
    </div>
  );
};
