import dotenv from "dotenv";
import app from "./app";

dotenv.config();

const PORT = Number(process.env.PORT) || 3001;

app.listen(PORT, () => {
  console.log(
    `🚀 Oscar Asset & Maintenance System API running on http://localhost:${PORT}`
  );
});