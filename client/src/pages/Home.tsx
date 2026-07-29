import MapView from "../components/map/MapView";
import useLocation from "../hooks/useLocation";

const Home = () => {
  useLocation();

  return <MapView />;
};

export default Home;