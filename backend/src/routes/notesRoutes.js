import { Router } from "express";

import { getAllNotes } from "../controllers/notes.js";

const notesRoutes = Router();
notesRoutes.get("/", getAllNotes);
export default notesRoutes;
