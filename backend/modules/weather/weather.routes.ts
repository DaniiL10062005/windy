import express from "express";
import controller from "./weather.controller";

const router = express.Router();

router.get(`/today`, controller.getWeatherInThisDay);
router.get(`/three-days`, controller.getWeatherInThreeDays);

export default router;
