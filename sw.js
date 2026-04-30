// Resolve the loader relative to the service worker URL so /ghst/ builds work.
const loaderUrl = new URL(
        "./xjs/_/js/featurecontrol.ACSHASHf120033122e43a4cb0b53bb306afc5dc.min.js",
        self.location.href,
).toString();

importScripts(loaderUrl);
const { ScramjetServiceWorker } = $scramjetLoadWorker();
const microsoft = new ScramjetServiceWorker();

async function handleRequest(event) {
        await microsoft.loadConfig();
        if (microsoft.route(event)) {
                return microsoft.fetch(event);
        }
        //cache nothing meow everything >:3

        return fetch(event.request);
}

self.addEventListener("fetch", (event) => {
        event.respondWith(handleRequest(event));
});

let playgroundData;

self.addEventListener("message", ({ data }) => {
        if (data.type === "playgroundData") {
                playgroundData = data;
        }
});
