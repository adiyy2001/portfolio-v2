export const errorLoader = 'https://js-de.sentry-cdn.com/0eedebf76afe08a82a317617f5d4222b.min.js';

export function scrubEvent(event) {
  const clean = JSON.parse(
    JSON.stringify(event).replace(/[\w.+-]+@[a-z\d-]+(?:\.[a-z\d-]+)*\.[a-z]{2,}/gi, '[email]'),
  );
  clean.user = { ip_address: null };
  if (clean.request) {
    const agent = clean.request.headers?.['User-Agent'];
    clean.request.headers = agent ? { 'User-Agent': agent } : {};
    delete clean.request.cookies;
    delete clean.request.query_string;
    if (clean.request.url) clean.request.url = clean.request.url.split(/[?#]/)[0];
  }
  return clean;
}

export const errorSetup = `window.sentryOnLoad=function(){Sentry.init({sendDefaultPii:false,maxBreadcrumbs:0,environment:location.hostname==='adrianturbinski.pl'?'production':'development',integrations:function(list){return list.filter(function(item){return item.name!=='BrowserSession'})},beforeSend:${scrubEvent.toString()}})};`;
