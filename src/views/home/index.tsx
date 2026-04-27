import Button from "@/components/button";
import logo from "@/assets/images/logo.svg";
import useAppContext from "@/context";

const HomeView = () => {
  const { setCurrentView } = useAppContext();

  return (
    <div className="text-center">
      <div className="max-w-60 mx-auto mb-5">
        <img src={logo} alt="Pan Am" className="w-full" />
      </div>
      <p className="text-3xl font-bold mb-3">SKYWAYS IA</p>
      <p className="text-xl text-balance mb-5">
        Para jugar en solitario al juego de mesa Pan Am
      </p>
      <p className="text-sm text-balance text-gray-600 mb-6">
        Reglas originales y tablas:{" "}
        <a
          href="https://boardgamegeek.com/profile/dacar95"
          target="_blank"
          rel="noopener noreferrer"
          className="underline text-sky-700"
        >
          @dacar95 (BGG)
        </a>
        <br />
        Adaptación y traducción español:{" "}
        <a
          href="https://www.youtube.com/@QuimericoInquilino"
          target="_blank"
          rel="noopener noreferrer"
          className="underline text-sky-700"
        >
          Quimérico Inquilino (Youtube)
        </a>
        <br />
        App desarrollada por:
        <a
          href="https://boardgamegeek.com/profile/davicazu"
          target="_blank"
          rel="noopener noreferrer"
          className="underline text-sky-700"
        >
          @davicazu (BGG)
        </a>
      </p>
      <div>
        <Button onClick={() => setCurrentView("events")}>Comenzar</Button>
      </div>
    </div>
  );
};

export default HomeView;
