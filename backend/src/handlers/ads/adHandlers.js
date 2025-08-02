import path from 'path';
import { fileURLToPath } from 'url';
import { readFile, writeFile } from 'fs/promises';
import { saveAdToFile, saveAdToSaveFile } from '../../database/adRepository.js';
import { v4 as uuidv4 } from 'uuid';
// Helpers
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const adsFilePath = path.join(__dirname, '../../database/ads.json');
const savedAdsPath = path.join(__dirname, '../../database/savead.json');

// GET /api/ads
export async function getAllAds(ctx) {
  try {
    const data = await readFile(adsFilePath, 'utf-8');
    const ads = JSON.parse(data);
    ctx.body = { success: true, data: ads };
  } catch (err) {
    ctx.status = 500;
    ctx.body = { success: false, message: 'Could not read ads data' };
  }
}

// GET /api/ads/search?q=...
export async function searchAds(ctx) {
  try {
    const keyword = ctx.query.q?.toLowerCase();
    if (!keyword) throw new Error('Missing keyword');

    const data = await readFile(adsFilePath, 'utf-8');
    const ads = JSON.parse(data);

    const results = ads.filter((ad) => {
      const combinedText = `${ad.title || ''} ${ad.body || ''}`.toLowerCase();
      return combinedText.includes(keyword);
    });

    ctx.body = { success: true, data: results };
  } catch (err) {
    ctx.status = 500;
    ctx.body = { success: false, message: 'Search failed' };
  }
}

// GET /api/ads/:id
export async function getAdDetails(ctx) {
  const id = ctx.params.id;

  try {
    const adsRaw = await readFile(adsFilePath, 'utf-8');
    const savedRaw = await readFile(savedAdsPath, 'utf-8');

    const ads = JSON.parse(adsRaw);
    const savedAds = JSON.parse(savedRaw);

    const ad = [...ads, ...savedAds].find((a) => a.id === id);

    if (!ad) {
      ctx.status = 404;
      ctx.body = { success: false, message: 'Ad not found' };
      return;
    }

    ctx.body = {
      success: true,
      data: ad,
    };
  } catch (err) {
    ctx.status = 500;
    ctx.body = {
      success: false,
      message: 'Error retrieving ad details',
    };
  }
}

export async function creatAd(ctx) {
  try {
    const ad = ctx.request.body;
    await saveAdToFile(ad);
    ctx.body = { success: true, message: 'Ad saved successfully' };
  } catch (err) {
    ctx.status = 400;
    ctx.body = { success: false, message: err.message };
  }
}

export async function filterAds(ctx) {
  console.log('🔍 Received filters:', ctx.request.body);
  try {
    const { platform, media, pageName, startDate } = ctx.request.body;

    const rawData = await readFile(adsFilePath, 'utf-8');
    let ads = JSON.parse(rawData);

    // FILTER by platform
    if (platform) {
      ads = ads.filter(ad => ad.platforms?.includes(platform));
    }

    // FILTER by media type
    if (media) {
      ads = ads.filter(ad => {
        if (media === 'image') return !!ad.image && !ad.video;
        if (media === 'video') return !!ad.video;
        if (media === 'none') return !ad.image && !ad.video;
        return true;
      });
    }

    // FILTER by page name
    if (pageName) {
      const query = pageName.toLowerCase();
      ads = ads.filter(ad => ad.pageName?.toLowerCase().includes(query));
    }

    // FILTER by date range
    if (ctx.request.body.fromDate && ctx.request.body.toDate) {
      const from = new Date(ctx.request.body.fromDate);
      const to = new Date(ctx.request.body.toDate);

      ads = ads.filter(ad => {
        const adDate = new Date(ad.startDate);
        return adDate >= from && adDate <= to;
      });
    }

    ctx.body = { success: true, data: ads };
  } catch (error) {
    console.error('❌ Error filtering ads:', error.message);
    ctx.status = 500;
    ctx.body = { success: false, message: 'Filtering failed' };
  }
}

export async function saveAd(ctx) {
  try {
    const newAd = ctx.request.body;

    newAd.id = newAd.id || uuidv4();
    if (!newAd.startDate) {
      newAd.startDate = new Date().toISOString().split('T')[0];
    }

    const rawData = await readFile(savedAdsPath, 'utf-8');
    const savedAds = JSON.parse(rawData);

    const exists = savedAds.some(ad => ad.id === newAd.id);
    if (exists) {
      ctx.status = 400;
      ctx.body = {
        success: false,
        message: 'Ad has already been saved',
      };
      return;
    }

    savedAds.push(newAd);
    await writeFile(savedAdsPath, JSON.stringify(savedAds, null, 2), 'utf-8');

    ctx.body = {
      success: true,
      message: 'Ad saved successfully',
      data: newAd,
    };
  } catch (error) {
    console.error('❌ Error saving ad:', error.message);
    ctx.status = 500;
    ctx.body = {
      success: false,
      message: 'Failed to save ad',
    };
  }
}

export async function getSavedAds(ctx) {
  try {
    const raw = await readFile(savedAdsPath, 'utf-8');
    const ads = JSON.parse(raw);
    ctx.body = { success: true, data: ads };
  } catch (error) {
    ctx.status = 500;
    ctx.body = { success: false, message: 'Failed to load saved ads' };
  }
}