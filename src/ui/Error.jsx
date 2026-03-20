import { useNavigate, useRouteError } from "react-router-dom";

function Error(){
    const error=useRouteError();
     const navigate=useNavigate();
    return(
        <div>
        <p>Something Went Wrong 😞</p>
        <p>{error.data}</p>
        <button className="text-blue-400" onClick={()=>navigate(-1)}>Go to &larr; </button>
        </div>
    )
}
export default Error;