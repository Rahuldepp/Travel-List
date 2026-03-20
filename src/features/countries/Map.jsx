import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { getallCities } from "./countrySlice";
function Map() {
  const {lat,lng,name}=useParams();
  const data=useSelector(getallCities)

   return (
    <div style={{ height: "600px", width:"auto" }}>
      <MapContainer
        center={[lat, lng]}
        zoom={10}
        scrollWheelZoom={false}
        style={{ height: "100%", width: "100%" }}  // important: give it size
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {(data.length>0)&& data.map(city=>

        <Marker position={[city.lat,city.lng]}>
        <Popup>{city.name}</Popup>
      </Marker>
        )
        }

      </MapContainer>
    </div>
  );
}

export default Map;