import Koa from 'koa';
import Router from 'koa-router';
import { koaBody } from 'koa-body';
import dotenv from 'dotenv';
import adRoutes from './routes/adRoutes.js';
import cors from '@koa/cors';

dotenv.config();
const app = new Koa();
app.use(cors());
const router = new Router();

app.use(koaBody());
app.use(adRoutes.routes()).use(adRoutes.allowedMethods());

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
