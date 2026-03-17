import Identicon from "react-identicons";
import { setGlobalState } from "../store";

const digitalData = [
  {
    number: "123k",
    text: "Users",
  },
  {
    number: "152k",
    text: "Artworks",
  },
  {
    number: "200k",
    text: "Artists",
  },
];

const imgHero =
  "https://images.cointelegraph.com/images/1434_aHR0cHM6Ly9zMy5jb2ludGVsZWdyYXBoLmNvbS91cGxvYWRzLzIwMjEtMDYvNGE4NmNmOWQtODM2Mi00YmVhLThiMzctZDEyODAxNjUxZTE1LmpwZWc=.jpg";
const Hero = () => {
  return (
    <div className="flex flex-col md:flex-row w-4/5 justify-between items-center mx-auto py-10">
      <div className="md:w-3/6 w-full">
        <div>
          <h1 className="text-white text-5xl font-bold">
            Buy and Sell <br />
            Digital Arts,
            <br />
            <span className="text-gradient">NFTs</span> Collectibles
          </h1>
          <p className="text-gray-500 font-semibold text-sm mt-3">
            Mint and collect the hottest NFTs around.
          </p>
        </div>
        <div className="flex mt-5">
          <button
            className="shadow-xl shadow-black text-white  bg-[#e32970] hover:bg-[#bd255f] rounded-full p-3"
            onClick={() => setGlobalState("modal", "scale-100")}
          >
            Create NFT
          </button>
        </div>
        <div className="w-3/4 flex justify-between items-center mt-5">
          {digitalData.map((item, i) => (
            <div className="text-white" key={i + item.text}>
              <p className="font-bold">{item.number}</p>
              <small className="text-gray-300">{item.text}</small>
            </div>
          ))}
        </div>
      </div>
      <div className="shadow-xl shadow-black md:w-2/5 w-full mt-10 md:mt-0 rounded-md overflow-hidden bg-gray-800">
        <img
          className="h-60 w-full object-cover"
          src={imgHero}
          alt="img-hero"
        />
        <div className="flex justify-start items-center p-3">
          <Identicon
            string="0x21....876a"
            size={50}
            className="h-10 w-10 object-contain rounded-full mr-3"
          />
          <p className="text-white font-semibold">0x21....876a</p>
          <small className="text-pink-800 font-bold">@you</small>
        </div>
      </div>
    </div>
  );
};

export default Hero;
