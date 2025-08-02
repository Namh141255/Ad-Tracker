import Router from 'koa-router';
import {
  getAllAds,
  getAdDetails,
  searchAds,
  filterAds,
  saveAd,
  creatAd,
  getSavedAds,
} from '../handlers/ads/adHandlers.js';
import { adInputMiddleware } from '../middleware/adInputMiddleware.js';

const router = new Router({
  prefix: '/api',
});

router.get('/ads', getAllAds);
router.get('/ads/search', searchAds);
router.get('/ads/filter', filterAds);
router.get('/ads/saved', getSavedAds);
router.get('/ads/:id', getAdDetails);

router.post('/ads', adInputMiddleware, creatAd);
router.post('/ads/filter', filterAds);
router.post('/ads/save', saveAd);

export default router;