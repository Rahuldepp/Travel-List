import { useState } from "react";
import {useDispatch, useSelector } from "react-redux";
import GetTrendingCities from "../../services/apiTrendingCities";
import { useLoaderData, useNavigate } from "react-router-dom";
import FeaturedCity from "./FeaturedCity"
import { setusername } from "./userSlice";


function Home() {
  const [name, setname] = useState('');
  const data=useLoaderData();
  const dispatch=useDispatch();
  const navigate=useNavigate();


  function handleSubmit(e) {
    e.preventDefault();
    if(!name)return;
    dispatch(setusername(name));
    setname('');
    navigate('/countries')

   }

  return (
    <div className="flex flex-col items-center mt-10">
      <div className="h-70 flex flex-col items-center gap-1">
        <p className="font-bold text-2xl italic font-serif tracking-widest [word-spacing:8px]">
          Travel For Sole.
        </p>

        <p className="font-bold text-2xl italic font-serif tracking-widest [word-spacing:8px] text-amber-500">
          Create your next journey.
        </p>

        <p className="text-md italic font-serif tracking-widest mt-2">
          👋 welcome! Please start by telling your name:
        </p>

        <form
          onSubmit={handleSubmit}
          className="w-60 h-20 mt-5 flex flex-col items-center"
        >
          <input
            type="text"
            placeholder="Your name please"
            className="bg-gray-200 rounded-full px-3 py-2 w-full mb-4
            focus:outline-none focus:ring-2 focus:ring-amber-300 focus:ring-offset-2"
            value={name}
            onChange={(e) => setname(e.target.value)}
          />

          {/* Show button only when typing */}
          {name && (
            <button
              className="bg-amber-400 text-white px-4 py-2 rounded-full
              transition duration-200
              active:scale-90
              active:ring-4 active:ring-amber-300
              active:ring-offset-2" 
            >
              Submit
            </button>
          )}
        </form>
      </div>
 

      {/* /// featured images.... */}

      <div className="grid grid-cols-4 gap-6 mt-2 w-[900px]">     

        {data?.map((card)=><FeaturedCity data={card} key={card.id}/>)}
        
         
      </div>
    </div>
  );
}

export default Home;

async function loader() {
  const res = await GetTrendingCities();

  return res;
}
export { loader };
