import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const formData = await request.json();
  /*   console.log("Form data:", formData); */

  try {
    // Fai la richiesta al backend NestJS per la registrazione
    const response = await fetch("http://localhost:3000/auth/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    // Controlla la risposta dal backend NestJS
    if (!response.ok) {
      return NextResponse.json({ message: "Signup failed" }, { status: 400 });
    }

    // Se la registrazione è andata a buon fine, restituisci una risposta di successo
    const data = await response.json();
    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    console.error("Error during signup:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
