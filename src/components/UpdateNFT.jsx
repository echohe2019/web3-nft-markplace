import { useGlobalState, setGlobalState } from "../store";
import { useState } from "react";
import { FaTimes } from "react-icons/fa";
const imgHero =
  "https://images.cointelegraph.com/images/1434_aHR0cHM6Ly9zMy5jb2ludGVsZWdyYXBoLmNvbS91cGxvYWRzLzIwMjEtMDYvNGE4NmNmOWQtODM2Mi00YmVhLThiMzctZDEyODAxNjUxZTE1LmpwZWc=.jpg";

const UpdateNFT = () => {
  const [modal] = useGlobalState("updateModal");
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    fileUrl: "",
  });
  const [imgBase64, setImgBase64] = useState(null);
  const closeModal = () => {
    setGlobalState("updateModal", "scale-0");
    resetForm();
  };
  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      price: "",
      fileUrl: "",
    });
    setImgBase64(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.description || !formData.price) return;
    console.log("Minting", formData);
    setGlobalState("modal", "scale-0");
    resetForm();
  };
  return (
    <div
      className={`fixed top-0 left-0 w-screen h-screen flex items-center justify-center bg-black bg-opacity-50 transform transition-transform duration-300 ${modal}`}
    >
      <div className="bg-[#151c25] shadow-xl shadow-[#e32970] rounded-xl w-11/12 md:w-2/5 h-7/12 p-6">
        <form className="flex flex-col" onSubmit={handleSubmit}>
          <div className="flex justify-between items-center text-gray-400">
            <p className="font-semibold">Candy NFT</p>
            <button
              type="button"
              onClick={closeModal}
              className="boder-0 bg-transparent focus:outline-none"
            >
              <FaTimes />
            </button>
          </div>
          <div className="flex justify-center items-center rounded-xl mt-5">
            <div className="shrink-0 rounded-xl overflow-hidden h-80 w-120">
              <img
                className="h-full w-full object-cover cursor-pointer"
                src={imgBase64 || imgHero}
                alt={"NFT Hero"}
              />
            </div>
          </div>

          <div className="flex justify-between items-center bg-gray-800 rounded-xl mt-5">
            <input
              className="block w-full text-sm text-slate-500 bg-transparent border-0 cursor-pointer focuds:bo- focus:outline-none focus:ring-0"
              type="number"
              placeholder="Price(ETH)"
              name="price"
              required
              value={formData.price}
              min={0.01}
              step={0.01}
              onChange={(e) =>
                setFormData({ ...formData, price: e.target.value })
              }
            />
          </div>

          <button className="flex justify-center items-center w-full text-md shadow-lg shadow-black text-white text-sm bg-[#e32970] hover:bg-[#bd255f] cursor-pointer rounded-full p-2 mt-5">
            Update Now
          </button>
        </form>
      </div>
    </div>
  );
};

export default UpdateNFT;
