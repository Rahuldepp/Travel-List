import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AppLayout from "./ui/AppLayout";
import Home from "./features/home/Home";
import Error from "./ui/Error";
import Travels from "./features/travels/Travels";
import Profile from "./features/profile/Profile";
import { loader as HomePageLoader } from "./features/home/Home";
import Countries, {
  loader as CountriesPageLoader,
} from "./features/countries/Countries";
import CountryDetail from "./features/countries/CountryDetail";

const routes = createBrowserRouter([
  {
    element: <AppLayout />,
    errorElement: <Error />,
    children: [
      {
        path: "/",
        element: <Home />,
        loader: HomePageLoader,
      },
      {
        path: "/countries",
        element: <Countries />,
        loader: CountriesPageLoader,
      },
      {
        path: "/countries/:id/:name/:lat/:lng",
        element: <CountryDetail />,
      },
      {
        path: "/travels",
        element: <Travels />,
      },
      {
        path: "/profile",
        element: <Profile />,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={routes} />;
}

export default App;
