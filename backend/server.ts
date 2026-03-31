import express from "express";
import "dotenv/config";
import weatherRouter from "./modules/weather/weather.routes";
import session from "express-session";

const PORT = process.env.PORT || 3000;
const app = express();

app.use(
  session({
    secret: process.env.SESSION_SECRET || "dev-secret",
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 1000 * 60 * 60 * 24,
    },
  }),
);

app.use("/weather", weatherRouter);

app.listen(PORT, () => {
  console.log(`Example app listening on port ${PORT}`);
});
