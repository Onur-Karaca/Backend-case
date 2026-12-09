
import { fileURLToPath } from "node:url";

import express from "express";

import taskRoutes from "./routes/taskRoutes.js";

import errorHandler from "./middlewares/errorHandler.js"

const app = express();

const port = process.env.PORT || 3000;

app.use(express.json());

app.use(express.static(fileURLToPath(new URL("../public/", import.meta.url))));

app.use("/api/v1/tasks", taskRoutes);

app.use(errorHandler);

app.listen(port , () => {

    console.log(`Server is running on port ${port}`);    
});