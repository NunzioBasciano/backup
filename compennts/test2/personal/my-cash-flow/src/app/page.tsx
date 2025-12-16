"use client";
import { useEffect, useState } from "react";

interface FormProps {
  name: string;
  lastname: string;
  kids: number | null;
}

export default function Home() {
  const [counter, setCounter] = useState(0);
  const initialState = {
    name: "",
    lastname: "",
    kids: null,
  };

  const [form, setForm] = useState<FormProps>(initialState);
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    event.preventDefault();
    setForm({
      ...form,
      [event.target.name]: event.target.value,
      kids: counter,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    console.log(form);
  };

  useEffect(() => {
    setForm(form);
  }, [form]);

  const validation = () => {
    if (counter - 1 == -1) {
      setCounter(counter);
    } else {
      setCounter(counter - 1);
    }
  };

  return (
    <div className="p-[20px] bg-mint-500 text-blue-400">
      <form onSubmit={handleSubmit} action="submit" className="flex gap-3">
        <input
          className="bg-amber-400"
          onChange={handleChange}
          type="text"
          name="name"
          value={form.name}
        />
        <input
          className="bg-green-400"
          onChange={handleChange}
          type="text"
          name="lastname"
          value={form.lastname}
        />
        <input type="number" id="points" name="points" step="1" />

        <div className="input-group">
          <span className="input-group-btn">
            <button
              className="btn btn-default btn-subtract"
              type="button"
              onClick={() => {
                validation();
              }}
            >
              -
            </button>
          </span>
          <input
            type="text"
            className="form-control no-padding text-center item-quantity"
            value={counter}
          />
          <span className="input-group-btn">
            <button
              className="btn btn-default btn-add"
              type="button"
              onClick={() => setCounter(counter + 1)}
            >
              +
            </button>
          </span>
        </div>
        <input type="submit" value="clica" />
      </form>

      <div>
        <h1>{form?.name}</h1>
        <h2>{form?.lastname}</h2>
      </div>
    </div>
  );
}
