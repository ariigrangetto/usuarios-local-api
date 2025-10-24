import express from "express";
import router from "./routers/users.js";
import { engine } from "express-handlebars";
import cors from "cors";

const app = express();
app.disable("x-powered-by");
app.use(cors());

//middleware global por lo tanto va arriba de todo
app.use(express.json());

//setting handlebars
app.engine(".hbs", engine({ extname: ".hbs" }));
app.set("view engine", ".hbs");
app.set("views", "./views");

app.use("/users", router);

//middleware en caso de error
app.use((req, res) => {
  res.status(401).send("<h1>401</h1>");
});

const PORT = process.env.PORT;

app.listen(PORT, () =>
  console.log(`Servidor escuchando en http://localhost:${PORT}`)
);
app.on("error", (error) => console.log(`${error}`));
