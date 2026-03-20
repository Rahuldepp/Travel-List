import { useState } from "react";

function SearchCountry({searchCountry, setSearchedCountry}) {
   function handleForm(e) {
    e.preventDefault();
    setSearchedCountry(searchCountry);
   }
  return (
    <div className="h-16  flex items-center justify-center">
      <form className="flex gap-2 items-center" onSubmit={handleForm}>
        <input
          type="text"
          placeholder="Country you want to visit"
          className="bg-gray-200 rounded-full px-4 py-2 w-full
    focus:outline-none focus:ring-2 focus:ring-amber-300 focus:ring-offset-2"
          value={searchCountry}
          onChange={(e) => setSearchedCountry(e.target.value)}
        />
         
      </form>
     </div>
  );
}
export default SearchCountry;
