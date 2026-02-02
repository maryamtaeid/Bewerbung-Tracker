const output = document.getElementById('output');


function simulateServerTask(shouldFail = false) {
    return new Promise((resolve, reject) => {
        output.className = 'result loading';
        output.innerText = "Connecting to server... (2 seconds wait)";

        setTimeout(() => {
            if (shouldFail) {
                reject("Error: Connection lost!"); 
            } else {
                resolve("Data received successfully!"); 
            }
        }, 2000);
    });
}


document.getElementById('promiseBtn').addEventListener('click', () => {
    simulateServerTask(false) 
        .then((message) => {
            output.className = 'result success';
            output.innerText = message;
        })
        .catch((error) => {
            output.className = 'result error';
            output.innerText = error;
        });
});

document.getElementById('asyncBtn').addEventListener('click', async () => {
    try {
        
        const message = await simulateServerTask(false); 
        output.className = 'result success';
        output.innerText = "Async/Await says: " + message;
    } catch (error) {
      
        output.className = 'result error';
        output.innerText = error;
    }
});