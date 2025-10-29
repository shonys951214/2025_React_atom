import { ToastContainer, toast } from "react-toastify";
import Champ from "./molecules/Champ";
import { useChamp, useLoLLine } from "./store/store";
import { data } from "./champ";

function App() {
  const updateChampions = useLoLLine((state) => state.champ);
  const champions = Object.values(data.data);
  return (
    <>
      <div className="container mx-auto grid grid-cols-6 gap-4">
        <button onClick={() => console.log(updateChampions)}>
          선택된 챔프 이름
        </button>
        {champions.map((v) => (
          <Champ blurb={v.blurb} src={v.image.full} name={v.name}></Champ>
        ))}
      </div>
      <ToastContainer />
    </>
  );
}

export default App;
