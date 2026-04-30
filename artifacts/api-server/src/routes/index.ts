import { Router, type IRouter } from "express";
import healthRouter from "./health";
import openaiRouter from "./openai/conversations";
import portfolioRouter from "./portfolio/index";
import reportRouter from "./report/index";
import realtimeRouter from "./realtime/index";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/openai", openaiRouter);
router.use("/portfolio", portfolioRouter);
router.use("/report", reportRouter);
router.use("/realtime", realtimeRouter);

export default router;
