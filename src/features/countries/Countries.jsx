import CountryList from "./CountryList";
import SearchCountry from "./SearchCountry";
import GetCountries from "../../services/apiCountryList";
import { useLoaderData } from "react-router-dom";
import { useState } from "react";

function Countries() {
  const data = useLoaderData();
  const [searchedCountry, setSearchedCountry] = useState("");

  const filteredCountries =
    searchedCountry.length > 2
      ? data.filter((country) =>
          country.name
            .toLowerCase()
            .includes(searchedCountry.toLowerCase())
        )
      : data;

  return (
    <div>
      <SearchCountry
        searchCountry={searchedCountry}
        setSearchedCountry={setSearchedCountry}
      />

      <div className="grid grid-cols-4 gap-6 p-6">
        {filteredCountries.map((country) => (
          <CountryList country={country} key={country.id} />
        ))}
      </div>
    </div>
  );
}

export default Countries;

async function loader() {
  const res = await GetCountries();
  return res;
}

export { loader };