import Image from "../atom/Image";
import Name from "../atom/Name";

const Champ = (props) => {
  return (
    <div className="flex flex-col gap-1 items-center">
      <Image {...props} />
      <Name {...props} />
    </div>
  );
};

export default Champ;
