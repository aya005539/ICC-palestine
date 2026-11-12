import { Router, type IRouter } from "express";
import healthRouter from "./health";
import videoRouter from "./video";
import launchPhotosRouter from "./launch-photos";

const router: IRouter = Router();

router.use(healthRouter);
router.use(videoRouter);
router.use(launchPhotosRouter);

export default router;
