import process from "node:process";
import app from "./app.mjs";

const PORT = process.env.port || 5002;

app.listen(PORT,()=>{
    console.log(`Todocer server running on port ${PORT}`)
});