
import { Html, useProgress } from "@react-three/drei";

const Loader = () => {
  const { progress } = useProgress();

  return (
    <Html center>
      <div className="flex flex-col items-center justify-center">
        <p className="text-white text-xl font-bold">
          {progress.toFixed(0)}%
        </p>
        <p className="text-white">Loading...</p>
      </div>
    </Html>
  );
};

export default Loader;
