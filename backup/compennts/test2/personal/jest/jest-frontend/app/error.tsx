"use client";

import FrameReload from "@/public/svg/frame_reload.svg";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="w-full h-screen-no-header flex items-center justify-center">
      <div className="border border-grey-blue rounded px-16 py-10 text-center">
        <h2 className="text-3xl font-semibold mb-1.5">Ops....</h2>
        <p className="text-xs font-medium text-grey-dark mb-6">
          Si è verificato un errore generico!
        </p>
        <button
          onClick={() => location.reload()}
          className=" px-3 py-1.5 flex justify-center items-center text-sm border border-violet rounded bg-transparent w-full hover:bg-transparent hover:border-violet"
        >
          <FrameReload className="w-4 h-4 fill-violet mr-1.5" />
          <span className="text-violet">Ricarica</span>
        </button>
      </div>
    </div>
  );
}
