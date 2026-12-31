/**
 * Portfolio contact form -> my Gmail. Runs free in my own Google account.
 *
 * Set-up: script.google.com > New project > paste this file > Deploy > New deployment > Web app,
 * "Execute as: Me", "Who has access: Anyone". Put the link ending in /exec in data/profile.ts (contactEndpoint).
 * After changing this file: Deploy > Manage deployments > Edit > Version: New version, so the link stays the same.
 */
var TO = 'shaili.saini6@gmail.com';

/** Messages accepted per 10 minutes, so nobody can flood the inbox. Google itself allows about 100 emails a day. */
var LIMIT = 10;

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var name = clean(data.name, 100).replace(/\s+/g, ' ');
    var email = clean(data.email, 200);
    var message = clean(data.message, 5000);

    // People never see the "extra" box; only bots fill it in.
    if (data.extra) return reply(false);
    if (!name || !message || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) return reply(false);
    if (tooMany()) return reply(false);

    MailApp.sendEmail({
      to: TO,
      replyTo: email, // pressing Reply in Gmail answers the visitor
      name: 'Portfolio website',
      subject: 'Portfolio message from ' + name,
      body: message + '\n\n--\n' + name + '\n' + email + '\nSent from the contact form on my portfolio'
    });
    return reply(true);
  } catch (error) {
    console.error(error);
    return reply(false);
  }
}

/** Opening the link in a browser shows that it is live. */
function doGet() {
  return ContentService.createTextOutput('The contact form is connected.');
}

function clean(value, max) {
  return String(value || '').trim().slice(0, max);
}

function tooMany() {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var cache = CacheService.getScriptCache();
    var key = 'sent-' + Math.floor(Date.now() / 600000);
    var count = Number(cache.get(key) || 0);
    if (count >= LIMIT) return true;
    cache.put(key, String(count + 1), 600);
    return false;
  } finally {
    lock.releaseLock();
  }
}

function reply(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(ContentService.MimeType.JSON);
}
