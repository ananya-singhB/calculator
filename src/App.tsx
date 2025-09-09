import Calculator from "./Calculator";

function App() {
  return (
    <main className="flex flex-col items-center gap-8 py-16 bg-gradient-to-br from-purple-600 via-blue-500 to-cyan-400 ">
      <h1 className="text-4xl font-bold">Calculator</h1>
      <Calculator />
    </main>
  );
}

export default App;
