import { FaTimes } from "react-icons/fa";
import { getGlobalState, setGlobalState, useGlobalState } from "../store";
import Identicon from "react-identicons";
const imgHero =
  "https://images.cointelegraph.com/images/1434_aHR0cHM6Ly9zMy5jb2ludGVsZWdyYXBoLmNvbS91cGxvYWRzLzIwMjEtMDYvNGE4NmNmOWQtODM2Mi00YmVhLThiMzctZDEyODAxNjUxZTE1LmpwZWc=.jpg";

const ShowNft = () => {
  const closeModal = () => {
    setGlobalState("showModal", "scale-0");
  };
  const [modal] = useGlobalState("showModal");
  const onChangePrice = () => {
    closeModal();
    setGlobalState("updateModal", "scale-100");
  };
  return (
    <div
      className={`fixed top-0 left-0 w-screen h-screen flex items-center justify-center bg-black bg-opacity-50 transform transition-transform duration-300 ${modal}`}
    >
      <div className="bg-[#151c25] shadow-xl shadow-[#e32970] rounded-xl w-11/12 md:w-2/5 h-7/12 p-6">
        <form className="flex flex-col">
          <div className="flex justify-between items-center text-gray-400">
            <p className="font-semibold">Buy NFT</p>
            <button
              type="button"
              onClick={closeModal}
              className="boder-0 bg-transparent focus:outline-none"
            >
              <FaTimes />
            </button>
          </div>

          <div className="flex flex-row justify-center items-center rounded-xl mt-5">
            <div className="shrink-0 rounded-xl overflow-hidden h-80 w-120">
              <img
                className="h-full w-full object-cover cursor-pointer"
                src={imgHero}
                alt="hero"
              />
            </div>
          </div>

          <div className="flex flex-col justify-start rounded-xl mt-5">
            <h4 className="text-white font-semibold">'title'</h4>
            <p className="text-gray-400 text-xs my-1">
              'descriptionnft?.owner ? truncate(nft.owner, 4, 4, 11)nft?.owner ?
              truncate(nft.owner, 4, 4, 11)nft?.owner ? truncate(nft.owner, 4,
              4, 11)nft?.owner ? truncate(nft.owner, 4, 4, 11)nft?.owner ?
              truncate(nft.owner, 4, 4, 11)nft?.owner ? truncate(nft.owner, 4,
              4, 11)nft?.owner ? truncate(nft.owner, 4, 4, 11)nft?.owner ?
              truncate(nft.owner, 4, 4, 11)'
            </p>

            <div className="flex justify-between items-center mt-3 text-white">
              <div className="flex justify-start items-center">
                <Identicon
                  string="0x123....456"
                  size={50}
                  className="h-10 w-10 object-contain rounded-full mr-3"
                />
                <div className="flex flex-col justify-center items-start">
                  <small className="text-white font-bold">@owner</small>
                  <small className="text-pink-800 font-semibold">
                    {/* {nft?.owner ? truncate(nft.owner, 4, 4, 11) : '...'} */}
                    0x123....456
                  </small>
                </div>
              </div>

              <div className="flex flex-col">
                <small className="text-xs">Current Price</small>
                {/* <p className="text-sm font-semibold">{nft?.cost} ETH</p> */}
                <p className="text-sm font-semibold">0.01 ETH</p>
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center space-x-2">
            <button
              type="button"
              className="flex justify-center items-center w-full text-md shadow-lg shadow-black text-white text-sm bg-[#e32970] hover:bg-[#bd255f] cursor-pointer rounded-full p-2 mt-5"
            >
              Purchase Now
            </button>
            <button
              type="button"
              className="flex justify-center items-center w-full text-md shadow-lg shadow-black text-white text-sm bg-[#e32970] hover:bg-[#bd255f] cursor-pointer rounded-full p-2 mt-5"
              onClick={onChangePrice}
            >
              Change price
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
export default ShowNft;
