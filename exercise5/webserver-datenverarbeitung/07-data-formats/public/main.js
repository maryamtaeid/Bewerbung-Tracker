
function addToPage(title, name, age, job) {
    const container = document.getElementById("outputContainer");
    container.innerHTML += `
        <div style="border: 1px solid #ccc; margin: 10px; padding: 10px;">
            <h3>${title}</h3>
            <p>name: ${name}</p>
            <p>age: ${age}</p>
            <p>job: ${job}</p>
        </div>
    `;
}

// Fetch and process JSON data
fetch('data.json')
    .then(res => res.json())
    .then(data => {
        addToPage("Format JSON", data.name, data.age, data.occupation);
    });

// Fetch and process XML data
fetch('data.xml')
    .then(res => res.text()) 
    .then(str => new DOMParser().parseFromString(str, "text/xml")) 
    .then(xml => {
        const name = xml.getElementsByTagName("name")[0].textContent;
        const age = xml.getElementsByTagName("age")[0].textContent;
        const job = xml.getElementsByTagName("occupation")[0].textContent;
        addToPage("Format XML", name, age, job);
    });

// Fetch and process CSV data
fetch('data.csv')
    .then(res => res.text())
    .then(text => {
        const rows = text.split("\n"); 
        const dataRow = rows[1].split(","); 
        addToPage("Format CSV", dataRow[0], dataRow[1], dataRow[2]);
    });