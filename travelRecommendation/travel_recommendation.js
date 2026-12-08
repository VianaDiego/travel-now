var xhr = new XMLHttpRequest;
var url = './travel_recommendation_api.json';

xhr.open('GET', url, true);
xhr.responseType = 'json';

xhr.onload = function () {
    var response = xhr.response;
    
    function searchLocation() {
        var inputSearch = document.getElementById('searchBar');
        var inputValue = inputSearch.value.toLowerCase().trim();
                
        const keyFound = Object.keys(response).find(k => k.includes(inputValue));

        if (keyFound) {
            var items = response[keyFound];

            if(keyFound === "countries"){
                items = items.flatMap(country => country.cities);
                displayResults(items);
            } else {
                displayResults(items);
            }
        } else {
            console.log("Key NOT founded!");
            inputSearch.focus();
        }        
    }
    
    function displayResults(items){        
        var displayResult = document.getElementById('displayResult');
        displayResult.innerHTML = `<h2>Search Results</h2>`        
        items.forEach(element => {
            displayResult.innerHTML += `<img>IMAGE</img>`;
            displayResult.innerHTML += `<h3>${element.name}</h3>`;
            displayResult.innerHTML += `<p>${element.description}</>`;
        });
        
        displayResult.style.display = "block";
    }

    
    function clearSearch() {        
        document.getElementById('searchBar').value = '';
    }    

    const btnSearch = document.getElementById('btnSearch');
    btnSearch.addEventListener("click", () => {
        searchLocation();
        clearSearch();
    });

    const btnClear = document.getElementById('btnClear');
    btnClear.addEventListener("click", clearSearch);
}

xhr.send();
