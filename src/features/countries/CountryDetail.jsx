import { useEffect } from "react";
import { useFetcher, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addCity } from "./countrySlice";
import Map from "./Map";

function CountryDetail() {
  const { id } = useParams();
  const fetcher = useFetcher();
  const dispatch = useDispatch();

  // Load countries if not already loaded
  useEffect(() => {
    if (!fetcher.data && fetcher.state === "idle") {
      fetcher.load("/countries");
    }
  }, [fetcher.state, fetcher.data]);

  if (!fetcher.data) return <p>Loading country data...</p>;

  const currentCountry = fetcher.data.find((c) => c.id == id);

  if (!currentCountry) return <p>Country not found</p>;

  const { name, description, image, cities } = currentCountry;

  function handleSubmit(city) {
    const { id, name, lat, lng } = city;
    dispatch(addCity({ id, name, lat, lng }));
    console.log(`added ${name}`);
  }

  return (
    <div className="flex flex-col lg:flex-row gap-4 p-6 h-screen bg-gray-50">
      {/* Left part: Country info + scrollable cities */}
      <div className="lg:w-1/2 flex overflow-y-auto flex-col gap-4 h-full">
        {/* Country Info */}
        <div className="bg-gray-100 rounded-xl shadow-md overflow-hidden">
          <img src={image} alt={name} className="w-full h-60 object-cover" />
          <div className="p-4">
            <h1 className="text-2xl font-bold">{name}</h1>
            <p className="mt-2 text-gray-700 italic ">{description}</p>
          </div>
        </div>

        {/* Scrollable city list */}
        <div className="flex-1 overflow-y-auto space-y-4 bg-gray-50">
          {cities.map((city) => (
            <div
              key={city.id}
              className="flex items-center bg-gray-100  rounded-xl overflow-hidden"
            >
              <img
                src={city.image}
                alt={city.name}
                className="w-36 h-24 object-cover rounded-l-xl"
              />
              <div className="flex-1 p-4">
                <h2 className="text-lg font-semibold">{city.name}</h2>
                <div className="flex items-center mt-2 space-x-2">
                  <button
                    className="px-4 py-2 bg-yellow-300 text-black rounded-full "
                    onClick={() => handleSubmit(city)}
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right part: Empty for now */}
      <div className="lg:w-1/2 h-full">
        {/* <div className="h-200 w-full"> */}
          <Map/>
         {/* </div> */}
      </div>
    </div>
  );
}

export default CountryDetail;
