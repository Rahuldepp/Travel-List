import { Link } from "react-router-dom";
import icon from '../assets/plane-solid-full.svg'
import { useSelector } from "react-redux";

function Header() {
  const username=useSelector((state)=>state.user.username);
  console.log(`your name->${username}`);
  return (
    <header className="w-full h-16 flex justify-center items-center relative bg-amber-300">
      
      {/* Left Icon */}
      <img
        src={icon}
        alt="logo"
        className="absolute left-[15px] h-10"
      />

      {/* Center Nav */}
      <nav className="w-[400px]">
        <ul className="flex justify-between py-3 px-3 bg-black text-white rounded-full">
          <li>
            <Link className="hover:bg-yellow-300 hover:text-black hover:rounded-full px-3 py-2" to="/">Home</Link>
          </li>
          <li>
            <Link className="hover:bg-yellow-300 hover:text-black hover:rounded-full px-3 py-2" to="/countries">Countries</Link>
          </li>
          <li>
            <Link className="hover:bg-yellow-300 hover:text-black hover:rounded-full px-3 py-2" to="/travels">Travels</Link>
          </li>
          {username&&<li>
            <Link className="hover:bg-yellow-300 hover:text-black hover:rounded-full px-3 py-2 text-l font-bold" to="/profile">
              {username.toUpperCase().slice(0,3)}
            </Link>
          </li>}
        </ul>
      </nav>

    </header>
  );
}
export default Header;








