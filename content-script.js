


// Function to find the main video element on the YouTube page
function getYoutubeVideoElement() {
    // Attempt to find the main video element
    return document.querySelector('video');
}

// Function to handle the tab focus change
function handleVisibilityChange() {
    const video = getYoutubeVideoElement();
    
    // Safety check: ensure the video element exists
    if (!video) {
        // console.log("No video element found.");
        return; 
    }

    // --- PAUSE LOGIC (Tab loses focus) ---
    if (document.hidden) {
        if (!video.paused) {
            video.pause();
            // Optional: Store a state so we know it was *our* script that paused it.
            video.setAttribute('data-was-auto-paused', 'true');
            console.log("YouTube tab lost focus. Video paused.");
        }
    } 
    // --- PLAY LOGIC (Tab regains focus) ---
    else {
        // Only attempt to play if the video is currently paused AND 
        // it was paused by our script (or you can remove the attribute check 
        // to resume all paused videos).
        if (video.paused && video.getAttribute('data-was-auto-paused') === 'true') {
            
            // The .play() method returns a Promise, which must be handled.
            const playPromise = video.play();

            if (playPromise !== undefined) {
                playPromise.then(_ => {
                    // Auto-play was successful!
                    video.removeAttribute('data-was-auto-paused');
                    console.log("YouTube tab regained focus. Video auto-played.");
                }).catch(error => {
                    // Auto-play was blocked by the browser.
                    console.warn("Auto-play blocked by browser policy. User must click play.", error);
                    // Leave the 'data-was-auto-paused' attribute so the user knows 
                    // they need to click it.
                });
            }
        }
    }
}

// Main execution: Attach the event listener to the document
document.addEventListener("visibilitychange", handleVisibilityChange);