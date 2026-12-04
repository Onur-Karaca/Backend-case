import express from "express";
import taskRoutes from "./routes/taskRoutes.js";

const app = express();

const port =process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => res.send("Hello World"));

app.use("/api/v1/tasks", taskRoutes);

app.listen(port , () => {

    console.log(`Server is running on port ${port}`);    
});