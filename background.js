import defaultContent from "./lib/json/default-settings.js";
import { sectionsDataKey } from "./options/js/option-utils.js";

async function ensureDefaultSections() {
    const stored = await chrome.storage.local.get(sectionsDataKey);
    const value = stored[sectionsDataKey];
    if (!value) {
        await chrome.storage.local.set({
            [sectionsDataKey]: JSON.stringify(defaultContent)
        });
        return;
    }
    try {
        JSON.parse(value);
    } catch (e) {
        chrome.notifications.create({
            type: "basic",
            iconUrl: "lib/icon/swap.black.png",
            title: "AEM URL Blender",
            message: "Your saved settings could not be read and may be corrupted. Please review them in the extension settings."
        });
    }
}

chrome.runtime.onInstalled.addListener(ensureDefaultSections);
chrome.runtime.onStartup.addListener(ensureDefaultSections);

// add the version to the action title, titles set via setTitle reset on browser restart so also run on startup
function setActionTitle() {
    const { version, action } = chrome.runtime.getManifest();
    chrome.action.setTitle({ title: `${ action.default_title } v${ version }` });
}

chrome.runtime.onInstalled.addListener(setActionTitle);
chrome.runtime.onStartup.addListener(setActionTitle);