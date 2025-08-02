import fs from 'fs/promises';
import path from 'path';
import fetch from 'node-fetch';
import dotenv from 'dotenv';
dotenv.config();

const API_HOST = 'ad-libraries.p.rapidapi.com';
const API_KEY = process.env.RAPID_API_KEY;
const FILE_PATH = path.resolve('./src/database/ads.json');

// 🧠 Chuyển đổi dữ liệu thô sang định dạng đơn giản
function transformAdData(data) {
  const card = data.snapshot?.cards?.[0] || {};
  return {
    id: data.adArchiveID,
    page: data.pageName,
    title: card.title || '',
    body: card.body || '',
    cta: card.cta_text || '',
    link: card.link_url || '',
    image: card.resized_image_url || '',
    platforms: data.publisherPlatform || []
  };
}

// 📥 Gọi API lấy dữ liệu 1 quảng cáo
async function fetchAd(ad_archive_id) {
  const url = `https://${API_HOST}/meta/ad/details?ad_archive_id=${ad_archive_id}`;

  const res = await fetch(url, {
    headers: {
      'x-rapidapi-host': API_HOST,
      'x-rapidapi-key': API_KEY
    }
  });

  if (!res.ok) {
    console.error(`❌ Failed to fetch ad ${ad_archive_id}:`, res.statusText);
    return null;
  }

  const json = await res.json();
  return transformAdData(json);
}

// 💾 Ghi vào file ads.json
async function saveAd(adData) {
  try {
    const raw = await fs.readFile(FILE_PATH, 'utf-8');
    const ads = JSON.parse(raw);
    ads.push(adData);

    await fs.writeFile(FILE_PATH, JSON.stringify(ads, null, 2));
    console.log(`✅ Saved ad: ${adData.title}`);
  } catch (err) {
    console.error('❌ Error saving ad:', err);
  }
}

// 📦 Main
async function main() {
  const sampleIds = [
  '720468303980091',
  '23855931035210288',
  '720498287243515',
  '23862228365970388',
  '23862006493440388',
  '720496709634731',
  '720493754068360',
  '23861045790690388',
  '720489211580060',
  '720479029803675'
];

  for (const id of sampleIds) {
    const ad = await fetchAd(id);
    if (ad) await saveAd(ad);
  }
}

main();
