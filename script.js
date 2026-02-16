document.addEventListener('DOMContentLoaded', () => {
    // 1. Interactive Work Button (The core joke)
    const workBtn = document.getElementById('work-btn');
    const workStatus = document.getElementById('work-status');
    const progressContainer = document.getElementById('progress-container');
    const progressBar = document.getElementById('progress-bar');
    
    let isWorking = false;
    let workProgress = 0;
    
    workBtn.addEventListener('click', () => {
        if (isWorking) return;
        
        isWorking = true;
        workStatus.innerText = "Attempting to care...";
        workBtn.disabled = true;
        progressContainer.style.display = 'block';
        
        const workInterval = setInterval(() => {
            workProgress += 1; // Slow progress
            progressBar.style.width = workProgress + '%';
            
            // Random chance to fail
            if (Math.random() > 0.95 && workProgress < 80) {
                clearInterval(workInterval);
                failWork();
            }
            
            if (workProgress >= 100) {
                clearInterval(workInterval);
                finishWork();
            }
        }, 50); // Speed of progress
    });
    
    function failWork() {
        workStatus.innerText = "Error: Too much effort. System Crash.";
        workStatus.style.color = 'red';
        progressBar.style.backgroundColor = 'red';
        setTimeout(resetWork, 2000);
    }
    
    function finishWork() {
        workStatus.innerText = "Task Failed Successfully (Commit pushed to wrong branch)";
        workStatus.style.color = 'green';
        progressBar.style.backgroundColor = 'green';
        setTimeout(resetWork, 3000);
    }
    
    function resetWork() {
        isWorking = false;
        workProgress = 0;
        workStatus.innerText = "Status: IDLE (Watching Netflix)";
        workStatus.style.color = 'black';
        progressBar.style.width = '0%';
        progressBar.style.backgroundColor = '#d81b60'; // Reset color
        workBtn.disabled = false;
        progressContainer.style.display = 'none';
    }

    // 2. Add some console logs for devs who inspect
    console.log("Why are you looking here? Go back to work, Sabharish.");
    console.log("Oracle is watching you.");
});
