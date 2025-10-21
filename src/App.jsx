import { useState, useEffect } from 'react';
function App() {
  const [countries, setCountries] = useState([]);
  const [animals, setAnimals] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState(null);
   
  useEffect(() => {
  fetch('http://localhost:4000/countries')
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return response.json();
    })
    .then((data) => setCountries(data))
    .catch((error) => console.error("Fetch error:", error));
}, []);

  const handleCountryClick = (id) => {
    setSelectedCountry(id);
    fetch(`http://localhost:4000/countries/${id}/animals`)
      .then((response) => response.json())
      .then((data) => setAnimals(data));
  };

  return (
    <div className="App">
      <h1>Countries and Animals</h1>
      <ul>
        {countries.map((country) => (
          <li key={country.id} onClick={() => handleCountryClick(country.id)}> 
           <img alt={country?.name} src={country?.image_url}/>
           <p>{country.name}</p>  
          </li>
        ))}
      </ul>
      {selectedCountry && (
        <div>
          <h2>Animals in Selected Country</h2>
          <ul>
            {animals.map((animal) => (
              <li key={animal.id}>{animal.name}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
export default App;