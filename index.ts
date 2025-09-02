import express from "express";
import router from "./routes";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 8000;

app.use(cors());
app.use(express.json());
app.use("/integrations", router);

app.listen(PORT, () => {
    console.log(`Server is listening at Port ${PORT}`);
});