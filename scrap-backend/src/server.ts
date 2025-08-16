import express from "express";
import router from "./router/router";
import helmet from "helmet";
import checkEnvironmentsVariableService from "./domain/CoreModule/EnviromentsVariablesModule/CheckEnvironmentsVariablesService";
import rateLimit from "express-rate-limit"
import cors from 'cors';

const app = express();
app.use(helmet.hidePoweredBy());
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));
app.use(cors({ origin: '*' }))

checkEnvironmentsVariableService.checkVariables();


app.use(router);


export default app;