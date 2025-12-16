import { LABELS } from "@/constants";
import { checkFileExtensionAccepted } from "@/helpers";
import CloudUploadIcon from "@/public/svg/backup.svg";
import { TailwindProps } from "@/types";
import { Dispatch, SetStateAction, useRef, useState } from "react";
import { useUpdateEffect } from "usehooks-ts";

export interface DragAndDropProps extends TailwindProps {
  currentFiles: any[];
  setCurrentFiles: Dispatch<SetStateAction<any[]>>;
  disabled?: boolean;
}

export const DragAndDrop = ({
  className,
  currentFiles,
  setCurrentFiles,
  disabled,
}: DragAndDropProps) => {
  const [dragActive, setDragActive] = useState<boolean>(false);
  const inputRef = useRef<any>(null);
  const [files, setFiles] = useState<any[]>([]);

  useUpdateEffect(() => {
    files.length > 0 ? setCurrentFiles(files) : null; //setCurrentFiles(currentFiles.concat(files))
  }, [files]);

  function handleChange(e: any) {
    e.preventDefault();
    setFiles([]);
    if (e.target.files && e.target.files[0] && !disabled) {
      for (let i = 0; i < e.target.files["length"]; i++) {
        if (checkFileExtensionAccepted(e.target.files[i].name))
          setFiles((prevState: any) => [...prevState, e.target.files[i]]);
        else {
          // HANDLE ERROR
        }
      }
    }
  }

  function handleSubmitFile(e: any) {
    if (files.length === 0) {
      // no file has been submitted
    } else {
      // write submit logic here
    }
  }

  function handleDrop(e: any) {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    setFiles([]);
    if (e.dataTransfer.files && e.dataTransfer.files[0] && !disabled) {
      for (let i = 0; i < e.dataTransfer.files["length"]; i++) {
        if (checkFileExtensionAccepted(e.dataTransfer.files[i].name))
          setFiles((prevState: any) => [...prevState, e.dataTransfer.files[i]]);
        else {
          // HANDLE ERROR
        }
      }
    }
  }

  function handleDragLeave(e: any) {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
  }

  function handleDragOver(e: any) {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(true);
  }

  function handleDragEnter(e: any) {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(true);
  }

  function removeFile(fileName: string, idx: number) {
    const newArr = [...files];
    newArr.splice(idx, 1);
    setFiles([]);
    setFiles(newArr);
  }

  function openFileExplorer() {
    inputRef.current.value = "";
    inputRef.current.click();
  }

  return (
    <div
      className={`flex items-center justify-center w-full ${
        disabled ? "opacity-50" : ""
      }`}
    >
      <form
        className={`${
          dragActive && !disabled ? "bg-grey-light" : "bg-white"
        } w-full py-14 px-14 rounded-md  text-center flex flex-col items-center justify-center border border-grey-blue border-dashed shadow-bottom`}
        onDragEnter={handleDragEnter}
        onSubmit={(e) => e.preventDefault()}
        onDrop={handleDrop}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        encType="multipart/form-data"
      >
        <input
          className="hidden"
          ref={inputRef}
          type="file"
          name="file"
          id="file-input"
          onChange={handleChange}
          accept=".xls,.xlsx"
          disabled={disabled}
        />

        <p className="text-xs font-semibold first-letter:uppercase mb-1">
          {LABELS.drag_and_drop} o{" "}
          <span
            className={`${disabled ? "" : "cursor-pointer"} underline`}
            onClick={openFileExplorer}
          >
            {LABELS.scegli_dalla_cartella}
          </span>
        </p>

        <p className="text-xs font-medium first-letter:uppercase text-grey-soft">
          {LABELS.file_supportati}: XLS, XLSX
        </p>

        <CloudUploadIcon className="w-6 h-6 mt-2.5" />
      </form>
    </div>
  );
};
