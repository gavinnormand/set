import Game from "./Game";

function App() {
  return (
    <div className="mx-auto flex w-fit flex-col items-center gap-4 p-6">
      <img src="/logo.webp" className="w-64" />
      <Game />
    </div>
  );
}

export default App;
