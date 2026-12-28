/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-f99908ec'], (function (workbox) { 'use strict';

  importScripts("/sw-notifications.js");
  workbox.setCacheNameDetails({
    prefix: "yaqeen-v3"
  });
  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "sw-notifications.js",
    "revision": "a490190bc4bf35234423dc567947584e"
  }, {
    "url": "index.html",
    "revision": "741bddc4d0a680ad478d1fe5db7d85be"
  }, {
    "url": "icon.svg",
    "revision": "8d21091dadbf300409b783a2f634a071"
  }, {
    "url": "favicon.ico",
    "revision": "abdd65520d7409d177329467dc443341"
  }, {
    "url": "OneSignalSDKWorker.js",
    "revision": "8e3ee21f321e4291e1671535f04679c8"
  }, {
    "url": "assets/workbox-window.prod.es5-Bd17z0YL.js",
    "revision": null
  }, {
    "url": "assets/web-CBcys2ma.js",
    "revision": null
  }, {
    "url": "assets/web-B00CBiPL.js",
    "revision": null
  }, {
    "url": "assets/upload-jxhxA3zs.js",
    "revision": null
  }, {
    "url": "assets/shield-check-DBlx0gWp.js",
    "revision": null
  }, {
    "url": "assets/share-2-D1hkQPXg.js",
    "revision": null
  }, {
    "url": "assets/send-BGLLnOqK.js",
    "revision": null
  }, {
    "url": "assets/scale-4qZeEzxa.js",
    "revision": null
  }, {
    "url": "assets/layers-DBt8kUMT.js",
    "revision": null
  }, {
    "url": "assets/index-lsNja6Yg.css",
    "revision": null
  }, {
    "url": "assets/index-DiRffzMg.js",
    "revision": null
  }, {
    "url": "assets/hard-drive-BD4BNLp2.js",
    "revision": null
  }, {
    "url": "assets/hand-heart-DXhZYS0T.js",
    "revision": null
  }, {
    "url": "assets/film-Cjb3iySd.js",
    "revision": null
  }, {
    "url": "assets/copy-B6Y7H9TN.js",
    "revision": null
  }, {
    "url": "assets/circle-x-CvcSEqk-.js",
    "revision": null
  }, {
    "url": "assets/chevron-right-BotPz19y.js",
    "revision": null
  }, {
    "url": "assets/calendar-days-DW33O6wz.js",
    "revision": null
  }, {
    "url": "assets/bookmark-BX015b3q.js",
    "revision": null
  }, {
    "url": "assets/arrow-left-BpEKVFsT.js",
    "revision": null
  }, {
    "url": "assets/WidgetAndInfoViews-B8HK3ofy.js",
    "revision": null
  }, {
    "url": "assets/UpcomingOccasionsView-CZD3RPTC.js",
    "revision": null
  }, {
    "url": "assets/ToolsHubView-CArwf9Wd.js",
    "revision": null
  }, {
    "url": "assets/TawasheehView-ByxOghHc.js",
    "revision": null
  }, {
    "url": "assets/SunnahLibraryView-D8C4G7rv.js",
    "revision": null
  }, {
    "url": "assets/StoriesView-BCOOijGd.js",
    "revision": null
  }, {
    "url": "assets/ShaarawiView-BMq8MWKU.js",
    "revision": null
  }, {
    "url": "assets/RamadanQuizPanel-CKPYTBK-.js",
    "revision": null
  }, {
    "url": "assets/RamadanImsakiyaView-DkPe-pmS.js",
    "revision": null
  }, {
    "url": "assets/QuranRadioPanel-C9iDOcpu.js",
    "revision": null
  }, {
    "url": "assets/QuranKnowledgeQuizView-BCjK3eSH.js",
    "revision": null
  }, {
    "url": "assets/PrayerGuideView-DINHxOLe.js",
    "revision": null
  }, {
    "url": "assets/NearbyMosquesView-DU3o3Tme.js",
    "revision": null
  }, {
    "url": "assets/NawawiFortyView-nQLcl9i8.js",
    "revision": null
  }, {
    "url": "assets/NatureBackgroundsView-Dwgn2rFj.js",
    "revision": null
  }, {
    "url": "assets/MushafAudioView-B0KK0IOm.js",
    "revision": null
  }, {
    "url": "assets/LearnQuranView-EmfzzcdD.js",
    "revision": null
  }, {
    "url": "assets/KhatmahChallengePanel-CO2ZNEh9.js",
    "revision": null
  }, {
    "url": "assets/IslamicOccasionsMediaView-Bx8SzYB1.js",
    "revision": null
  }, {
    "url": "assets/HajjUmrahView-BSL1Ux5u.js",
    "revision": null
  }, {
    "url": "assets/HadithAdhkarView-DQyPV_aR.js",
    "revision": null
  }, {
    "url": "assets/HabitsFridayView-9Xbw8mAM.js",
    "revision": null
  }, {
    "url": "assets/ElectronicTasbihPanel-zml1X6Uz.js",
    "revision": null
  }, {
    "url": "assets/DownloadsManagerView-9nL9dLEB.js",
    "revision": null
  }, {
    "url": "assets/DeceasedSadaqahView-CECgjY2h.js",
    "revision": null
  }, {
    "url": "assets/ContactView-KsgjA6K_.js",
    "revision": null
  }, {
    "url": "assets/CardMakerView-BYH5yEaw.js",
    "revision": null
  }, {
    "url": "assets/CalendarImamsView-Cgvwakx5.js",
    "revision": null
  }, {
    "url": "assets/AskYaqeenAIView-BwvZymnz.js",
    "revision": null
  }, {
    "url": "apple-touch-icon.png",
    "revision": "c3816d8d7ed80dcb73b2c14dc4b2a58b"
  }, {
    "url": "favicon.ico",
    "revision": "abdd65520d7409d177329467dc443341"
  }, {
    "url": "icon.svg",
    "revision": "8d21091dadbf300409b783a2f634a071"
  }, {
    "url": "pwa-192x192.png",
    "revision": "3dad162eeb35a62c6c0409cfb91c3efb"
  }, {
    "url": "pwa-512x512.png",
    "revision": "6e40f70c840c354e320f4cc8ec9e790e"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "72fd1605286de55489ffedb24d10fbeb"
  }, {
    "url": "manifest.webmanifest",
    "revision": "f4850512afdb51f20ee6ad2bf3fb5398"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("/index.html"), {
    denylist: [/^\/api\//, /^\/sitemap\.xml$/, /^\/robots\.txt$/]
  }));
  workbox.registerRoute(/\/(?:apple-touch-icon|pwa-[^/]+)\.png(?:\?.*)?$/i, new workbox.NetworkFirst({
    "cacheName": "yaqeen-pwa-icons-v3",
    "networkTimeoutSeconds": 4,
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 12,
      maxAgeSeconds: 604800
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/\.(?:png|jpg|jpeg|webp|gif)$/i, new workbox.StaleWhileRevalidate({
    "cacheName": "yaqeen-images-cache-v3",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 80,
      maxAgeSeconds: 2592000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.googleapis\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "yaqeen-google-fonts-css",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 12,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.gstatic\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "yaqeen-google-fonts-files",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 30,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/api\.alquran\.cloud\/.*/i, new workbox.CacheFirst({
    "cacheName": "yaqeen-quran-tafsir-api",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 400,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/(www\.)?mp3quran\.net\/api\/.*/i, new workbox.StaleWhileRevalidate({
    "cacheName": "yaqeen-reciters-api",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 20,
      maxAgeSeconds: 2592000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/cdn\.jsdelivr\.net\/gh\/fawazahmed0\/hadith-api.*/i, new workbox.CacheFirst({
    "cacheName": "yaqeen-sunnah-books-api",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 200,
      maxAgeSeconds: 15552000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/everyayah\.com\/data\/.*\.mp3$/i, new workbox.CacheFirst({
    "cacheName": "yaqeen-ayah-audio",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 400,
      maxAgeSeconds: 7776000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/cdn\.mp3quran\.net\/audio\/.*\.mp3$/i, new workbox.CacheFirst({
    "cacheName": "yaqeen-surah-audio",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 60,
      maxAgeSeconds: 7776000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/cdn\.aladhan\.com\/audio\/adhans\/.*\.mp3$/i, new workbox.CacheFirst({
    "cacheName": "yaqeen-adhan-audio-v2",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 24,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^\/api\/audio-proxy\?url=.*/i, new workbox.CacheFirst({
    "cacheName": "yaqeen-proxied-audio-v1",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 80,
      maxAgeSeconds: 7776000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');

}));
