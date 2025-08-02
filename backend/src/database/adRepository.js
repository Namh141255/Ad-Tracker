import path from 'path';
import { readFile, writeFile } from 'fs/promises';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const adsFilePath = path.join(__dirname, '../database/ads.json');
const savedAdsPath = path.join(__dirname, '../database/savead.json');

export async function saveAdToFile(ad) {
  const raw = await readFile(adsFilePath, 'utf-8');
  const ads = JSON.parse(raw);
  ads.push(ad);
  await writeFile(adsFilePath, JSON.stringify(ads, null, 2), 'utf-8');
}

export async function saveAdToSaveFile(ad) {
  const raw = await readFile(savedAdsPath, 'utf-8');
  const ads = JSON.parse(raw);
  ads.push(ad);
  await writeFile(savedAdsPath, JSON.stringify(ads, null, 2), 'utf-8');
}
