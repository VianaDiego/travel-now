var xhr = new XMLHttpRequest;
var url = './travel_recommendation_api.json';

xhr.open('GET', url, true);
xhr.responseType = 'json';

xhr.onload = function () {
    var response = xhr.response;
    
    function searchLocation() {
        var inputSearch = document.getElementById('searchBar');
        var inputValue = inputSearch.value.toLowerCase().trim();
        if (inputValue.length < 3) {
            inputSearch.focus();
            return;
        }
                
        const keyFound = Object.keys(response).find(k => k.includes(inputValue));

        if (keyFound || inputValue === "country") {
            var items = inputValue === "country" ? response["countries"] : response[keyFound];

            if(keyFound === "countries" || inputValue === "country"){
                items = items.flatMap(country => country.cities);
                displayResults(items);
            } else {
                displayResults(items);
            }
        } else {
            alert("Destination NOT found!");
            inputSearch.focus();
        }        
    }
    
    function displayResults(items){        
        var displayResult = document.getElementById('displayResult');
        let cardsResult = `<h2>Search Results</h2><div class="results-grid">`        
        items.forEach(element => {
            cardsResult += `
            <div class="result-card">
                <img src="${element.imageUrl}" alt="${element.name}">
                <div class="result-card-body">
                    <h3>${element.name}</h3>
                    <p>${element.description}</p>
                </div>
            </div>
            `;
        });
        cardsResult += `</div>`;
        
        displayResult.innerHTML = cardsResult;
        displayResult.style.display = "block";

        displayResult.scrollIntoView({behavior: "smooth"})
    }
    
    function clearSearch() {        
        const displayResult = document.getElementById('displayResult');
        displayResult.innerHTML = '';
        displayResult.style.display = "none";
    }    

    const btnSearch = document.getElementById('btnSearch');
    btnSearch.addEventListener("click", () => {
        searchLocation();
        document.getElementById('searchBar').value = '';
    });

    const btnClear = document.getElementById('btnClear');
    btnClear.addEventListener("click", clearSearch);
}

xhr.send();
