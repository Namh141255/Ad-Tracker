export function transformAdData(raw) {
  const ad = raw?.snapshot || raw;

  return {
    pageName: raw.pageName || raw.page_name || '',
    title: ad.title || '',
    body: ad.body || '',
    cta: ad.cta_text || ad.cta_type || '',
    link: ad.link_url || '',
    image: ad.original_image_url || ad.resized_image_url || '',
    video: ad.video_hd_url || ad.video_sd_url || null,
    platforms: raw.publisherPlatform || []
  };
}
