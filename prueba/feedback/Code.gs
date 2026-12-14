// SPDX-License-Identifier: AGPL-3.0-only
// The Alchemy of a Year · Gnomai Lab
// Standalone Google Apps Script. Deploy as the owner, accessible without login.
// No Gmail inbox, Sheets or Drive scopes. Never log the request or error text.
function result_(status) {
  return ContentService.createTextOutput(JSON.stringify({status: status}))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  let data;
  try {
    if (!e || !e.postData || e.postData.contents.length > 10000) return result_('invalid');
    data = JSON.parse(e.postData.contents);
  } catch (_) {
    return result_('invalid');
  }
  if (!data || typeof data !== 'object' ||
      Object.keys(data).sort().join(',') !== 'email,id,message,website' ||
      data.website !== '' || typeof data.message !== 'string' ||
      !data.message.trim() || data.message.length > 1500 ||
      typeof data.email !== 'string' || data.email.length > 254 ||
      (data.email && (!/^[^\s@<>,;:"]+@[^\s@<>,;:"]+\.[^\s@<>,;:"]+$/.test(data.email) || /[\x00-\x1F\x7F]/.test(data.email))) ||
      typeof data.id !== 'string' || !/^[a-f0-9]{32}$/.test(data.id)) {
    return result_('invalid');
  }

  // Only short-lived random request IDs and counters enter the cache.
  // The global ceiling limits spam even when the form URL is public.
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(3000)) return result_('busy');
  try {
    const cache = CacheService.getScriptCache();
    const key = 'feedback-' + data.id;
    const previous = cache.get(key);
    if (previous) return result_(previous);
    const minute = 'minute-' + Math.floor(Date.now() / 60000);
    const count = Number(cache.get(minute) || 0);
    if (count >= 5 || MailApp.getRemainingDailyQuota() < 1) return result_('busy');
    cache.put(minute, String(count + 1), 120);
    cache.put(key, 'unknown', 600);
    // User content is plain text only. No user-supplied recipients or headers.
    MailApp.sendEmail('gnomailab@gmail.com', 'Feedback — The Alchemy of a Year',
      data.message.trim() + (data.email ? '\n\nContact / Contacto\n' + data.email : ''));
    cache.put(key, 'sent', 21600);
    return result_('sent');
  } catch (_) {
    return result_('unknown');
  } finally {
    lock.releaseLock();
  }
}
