// document.getElementById('loadDataButton').addEventListener('click', () => {
//     const url = 'https://jsonplaceholder.typicode.com/users'; // Beispiel-API

//     fetch(url)
//         .then(response => {
//             if (!response.ok) {
//                 throw new Error(`HTTP-Fehler! Status: ${response.status}`);
//             }
//             return response.json();
//         })
//         .then(data => {
//             const list = document.getElementById('data-list');
//             list.innerHTML = ''; // Vorherige Einträge leeren

//             data.forEach(user => {
//                 const listItem = document.createElement('li');
//                 listItem.textContent = `${user.name} (${user.email})`;
//                 list.appendChild(listItem);
//             });
//         })
//         .catch(error => {
//             console.error('Fehler beim Abrufen der Daten:', error);
//             alert('Es gab einen Fehler beim Laden der Daten.');
//         });
// });

// Erweiterung: Suchfunktion hinzufügen
let allUsers = [];
const loadBtn = document.getElementById('loadDataButton');
const searchBox = document.getElementById('searchBox');
const sortBtn = document.getElementById('sortButton');
const list = document.getElementById('data-list');
const loadingText = document.getElementById('loading');

// 1. Fetch Data with Loading Animation
loadBtn.addEventListener('click', () => {
    loadingText.style.display = 'block'; // Show Loading
    list.innerHTML = '';
    
    fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => {
            if (!response.ok) throw new Error('Network response was not ok');
            return response.json();
        })
        .then(data => {
            allUsers = data;
            renderList(allUsers);
            
            // Enable controls after data is loaded
            searchBox.disabled = false;
            sortBtn.disabled = false;
        })
        .catch(error => console.error('Fetch error:', error))
        .finally(() => {
            loadingText.style.display = 'none'; // Hide Loading
        });
});

// 2. Render List Function
function renderList(users) {
    list.innerHTML = '';
    users.forEach(user => {
        const li = document.createElement('li');
        li.textContent = `${user.name} - ${user.email}`;
        list.appendChild(li);
    });
}

// 3. Real-time Filtering (Search)
searchBox.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filtered = allUsers.filter(user => 
        user.name.toLowerCase().includes(searchTerm)
    );
    renderList(filtered);
});

// 4. Sorting Function
sortBtn.addEventListener('click', () => {
    const sorted = [...allUsers].sort((a, b) => a.name.localeCompare(b.name));
    renderList(sorted);
});
