import fetch from 'node-fetch';
import dotenv from 'dotenv';

dotenv.config();

const API_HOST = 'ad-libraries.p.rapidapi.com';
const API_KEY = process.env.RAPID_API_KEY;

// Lấy chi tiết 1 quảng cáo
export async function fetchAdById(adId) {
  const res = await fetch(`https://${API_HOST}/meta/ad/details?ad_archive_id=${adId}`, {
    headers: {
      'x-rapidapi-host': API_HOST,
      'x-rapidapi-key': API_KEY
    }
  });

  if (!res.ok) throw new Error('Failed to fetch ad details');
  return await res.json();
}

// Tìm kiếm quảng cáo theo keyword
export async function fetchAdsByKeyword(keyword) {
  const res = await fetch(`https://${API_HOST}/meta/ad/search?keyword=${encodeURIComponent(keyword)}`, {
    headers: {
      'x-rapidapi-host': API_HOST,
      'x-rapidapi-key': API_KEY
    }
  });

  if (!res.ok) throw new Error('Search failed');
  return await res.json();
}

// Lấy tất cả quảng cáo (ví dụ hardcoded với keyword "skincare")
export async function fetchAllAds() {
  try {
    const res = await fetch(`https://${API_HOST}/meta/ad/search?keyword=skincare`, {
      headers: {
        'x-rapidapi-host': API_HOST,
        'x-rapidapi-key': API_KEY
      }
    });

    console.log('🔐 API KEY:', API_KEY);

    // Nếu lỗi từ server (ví dụ HTTP 403, 404...)
    if (!res.ok) {
      const errorText = await res.text();
      console.error('❌ API Error:', res.status, res.statusText, errorText);
      throw new Error(`Fetch all ads failed with status ${res.status}`);
    }

    const data = await res.json();
    console.log('✅ API Response:', data); // ← In ra data thực tế
    return data;
  } catch (err) {
    console.error('❌ Exception in fetchAllAds:', err); // ← In lỗi network hoặc lỗi khác
    throw new Error('Could not fetch ads from API');
  }
}
