import { Link, useNavigate } from "react-router-dom";

function CountryList({ country }) {
  const { name, image, id,lat,lng } = country;
  const navigate = useNavigate();

   
  console.log(country)

  return (

<Link to={`/countries/${id}/${name}/${lat}/${lng}`}>
    <div
     
      className="bg-white rounded-xl overflow-hidden shadow-md transform transition duration-300 hover:scale-105 hover:shadow-xl cursor-pointer"
    >
      <div className="overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-40 object-cover transition duration-300 hover:scale-110"
        />
      </div>
      <p className="text-center py-3 font-semibold">{name}</p>
    </div>
    </Link>
  );
}

export default CountryList;
