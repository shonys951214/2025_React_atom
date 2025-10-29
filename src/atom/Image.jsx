const Image = ({ src }) => {
  return (
    <img
      className="w-[100px] h-[100px] rounded-lg object-cover"
      src={`https://ddragon.leagueoflegends.com/cdn/15.21.1/img/champion/${src}`}
      alt=""
    />
  );
};

export default Image;
