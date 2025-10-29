import { toast } from "react-toastify";
import { useLoLLine } from "../store/store";

const Name = ({ name }) => {
  const notify = () => toast(`${name} 선택이 되었습니다!`);
  const updateChampions = useLoLLine((state) => state.updateChampions);

  return (
    <span
      onClick={() => {
        updateChampions(name);
        notify();
      }}
    >
      {name}
    </span>
  );
};

export default Name;
