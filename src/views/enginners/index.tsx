import Button from "@/components/button";
import Title from "@/components/title";
import useAppContext from "@/context";

const EngineersView = () => {
  const { setCurrentView } = useAppContext();

  return (
    <div className="text-center">
      <Title>Fase de Ingenieros</Title>
      <p className="text-2xl text-balance mb-5">
        Sin cambios con respecto al juego normal.
      </p>
      <p className="text-balance text-lg text-gray-700  mb-6">
        En caso de tener que elegir una opción, el jugador elegirá la{" "}
        <strong>más beneficiosa para SKYWAYS</strong> en ese momento.
      </p>
      <div>
        <Button onClick={() => setCurrentView("resolution")}>
          Fase de Resolución
        </Button>
      </div>
    </div>
  );
};

export default EngineersView;
