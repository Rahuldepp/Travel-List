
const url='http://localhost:3000/countries';
async function GetCountries(){
    const res=await fetch(url);
    if(!res.ok) throw new Error ("Failed to fetch data")
    const data=await res.json();
    return data;
 }

export default GetCountries;