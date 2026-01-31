import { InteractionsController } from "./controllers/interactions.controller";
import express from "express";

export const app = express();

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('Listening on port', PORT);
});

new InteractionsController();