import {Router} from "express";
import * as movieController from "../controllers/movieControllers.js";
import authenticate from "../middlewares/authenticate.js";

const router = Router();

router.get("/", movieController.getAllMovies);
router.get("/:id", movieController.getMovieById);
router.post("/create", movieController.createMovie);
router.put('/update/:id', authenticate, movieController.updateMovie);
router.delete("/delete/:id", movieController.deleteMovie);
router.get("/search/:query", movieController.searchMovie);

export default router;