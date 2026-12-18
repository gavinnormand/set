import Diamond from "./components/icons/Diamond";
import Oval from "./components/icons/Oval";
import Squiggle from "./components/icons/Squiggle";

function App() {
  return (
    <div className="flex flex-col m-auto w-full gap-2">
      {["RED", "GREEN", "PURPLE"].map((color) =>
        ["SOLID", "SHADED", "OUTLINE"].map((shading) =>
          [1, 2, 3].map((number) => (
            <Oval color={color} shading={shading} number={number} />
          )),
        ),
      )}
      {["RED", "GREEN", "PURPLE"].map((color) =>
        ["SOLID", "SHADED", "OUTLINE"].map((shading) =>
          [1, 2, 3].map((number) => (
            <Diamond color={color} shading={shading} number={number} />
          )),
        ),
      )}
      {["RED", "GREEN", "PURPLE"].map((color) =>
        ["SOLID", "SHADED", "OUTLINE"].map((shading) =>
          [1, 2, 3].map((number) => (
            <Squiggle color={color} shading={shading} number={number} />
          )),
        ),
      )}
    </div>
  );
}

export default App;
