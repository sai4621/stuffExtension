console.log("Hello world");

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === "runContentScript") {
      console.log("Message received from background script: runContentScript");
  
      // Send a response back to the background script
      sendResponse({ result: "Content script executed successfully" });
    }
  });
