import { readAll, readById, writeOne } from '../handlers/ads/adRepository.js';
import { searchAdsByKeyword } from '../services/facebookApi.js';

export async function searchAd(ctx) {
  try {
    const keyword = ctx.query.keyword;
    if (!keyword) {
      ctx.status = 400;
      ctx.body = { success: false, message: 'Keyword is required' };
      return;
    }

    const data = await searchAdsByKeyword(keyword);
    ctx.body = { success: true, data };
  } catch (error) {
    ctx.status = 500;
    ctx.body = { success: false, message: error.message };
  }
}

export async function getAllAds() {
  return await readAll();
}

export async function getAdById(id) {
  return await readById(id);
}

export async function createAd(ad) {
  await writeOne(ad);
  return ad;
}
