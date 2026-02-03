import express from 'express';
import notesRoutes from './routes/routesNotes.js'
import connectDb from '../config/db.js';
import dotenv from 'dotenv';

dotenv.config();
const app = express();

connectDb();
app.use( "/api/notes" , notesRoutes)


app.listen(5001,() =>{
    console.log("Server is running on port 5001"); 
})