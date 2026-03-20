function FeaturedCities({ data }) {
 
  const { name, image } = data;

  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md transform transition duration-300 hover:scale-105 hover:shadow-xl cursor-pointer">
      <div className="overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-40 object-cover transition duration-300 hover:scale-110"
        />
      </div>
      <p className="text-center py-3 font-semibold">{name}</p>
    </div>
  );
}

export default FeaturedCities;