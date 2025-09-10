let activeTabInfo = { url: null, startTime: null };
let timeLogsBuffer = [];

// Event listeners for tab changes
chrome.tabs.onActivated.addListener(handleTabChange);
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    if (tab.active && changeInfo.url) {
        handleTabChange();
    }
});
chrome.windows.onFocusChanged.addListener(windowId => {
    if (windowId === chrome.windows.WINDOW_ID_NONE) {
        logTime(); // Log time when user switches away from Chrome
        activeTabInfo = { url: null, startTime: null }; // Reset
    } else {
        handleTabChange();
    }
});

// Main functions
function logTime() {
    if (!activeTabInfo.startTime || !activeTabInfo.url) return;
    const endTime = new Date();
    const durationSeconds = Math.round((endTime - activeTabInfo.startTime) / 1000);

    if (durationSeconds > 2) { // Only log durations longer than 2 seconds
        timeLogsBuffer.push({
            url: activeTabInfo.url,
            duration: durationSeconds,
            endTime: endTime.toISOString()
        });
    }
}

function handleTabChange() {
    logTime(); // Log time for the previous tab
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs[0] && tabs[0].url && tabs[0].url.startsWith('http')) {
            activeTabInfo.url = tabs[0].url;
            activeTabInfo.startTime = new Date();
        } else {
            activeTabInfo.url = null;
            activeTabInfo.startTime = null;
        }
    });
}

// Alarm for periodic syncing
chrome.alarms.create('syncAlarm', { periodInMinutes: 1.0 });

chrome.alarms.onAlarm.addListener(async (alarm) => {
    if (alarm.name === 'syncAlarm' && timeLogsBuffer.length > 0) {
        const { token } = await chrome.storage.local.get(['token']);
        if (!token) {
            console.log("Cannot sync. User not logged in.");
            return;
        }

        try {
            const response = await fetch('http://localhost:5000/api/logs', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token': token
                },
                body: JSON.stringify(timeLogsBuffer)
            });

            if (response.ok) {
                console.log('Successfully synced data.');
                timeLogsBuffer = []; // Clear buffer only on success
            } else {
                console.error('Failed to sync data:', response.statusText);
            }
        } catch (error) {
            console.error('Error during sync:', error);
        }
    }
});