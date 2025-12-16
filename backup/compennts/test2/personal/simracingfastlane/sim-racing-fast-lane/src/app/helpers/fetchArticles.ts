export const fetchArticles = async () => {
  const isDevelopment = process.env.NODE_ENV === "development";
  const API_URL = isDevelopment
    ? "http://localhost:3000"
    : "https://sim-racing-fast-lane.vercel.app";

  try {
    const res = await fetch(`${API_URL}/api/articles`, {
      cache: "no-store",
    });
    if (!res.ok) throw new Error("Errore nel fetch");
    return res.json();
  } catch (error) {
    console.error(error);
    return [];
  }
};
