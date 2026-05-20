function sendMessageToContentScript() {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) {  // Ensure there's an active tab
        chrome.tabs.sendMessage(tabs[0].id, { action: "runContentScript" }, (response) => {
          console.log("Response from content script:", response);
        });
      }
    });
  }
  
  // Example of sending a message when the extension is installed or reloaded
  chrome.runtime.onInstalled.addListener(() => {
    console.log("Extension installed.");
    sendMessageToContentScript();  // Send a message when installed
  });