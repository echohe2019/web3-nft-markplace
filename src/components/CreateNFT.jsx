import { FaTimes } from "react-icons/fa";
import { useState, useRef } from "react";
import { setGlobalState, useGlobalState, setAlert } from "../store";
import { uploadFileToIPFS } from "../ipfs";
import { mintNFT } from "../Blockchain.service";

const imgHero =
  "https://images.cointelegraph.com/images/1434_aHR0cHM6Ly9zMy5jb2ludGVsZWdyYXBoLmNvbS91cGxvYWRzLzIwMjEtMDYvNGE4NmNmOWQtODM2Mi00YmVhLThiMzctZDEyODAxNjUxZTE1LmpwZWc=.jpg";

const CreateNft = () => {
  const [modal] = useGlobalState("modal");
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    file: null,
  });
  const [imgBase64, setImgBase64] = useState(null);

  // Handle file selection and preview
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, file });

      // Create preview using FileReader
      const reader = new FileReader();
      reader.onload = (event) => {
        setImgBase64(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.title ||
      !formData.price ||
      !formData.description ||
      !formData.file
    ) {
      setAlert("Please fill all fields and select an image", "red");
      return;
    }

    setGlobalState("modal", "scale-0");
    setGlobalState("loading", {
      show: true,
      msg: "Uploading image to local IPFS...",
    });

    try {
      // Upload image to local IPFS
      const imageResponse = await uploadFileToIPFS(formData.file);
      const imageUrl = imageResponse.url;

      console.log("Image uploaded to IPFS:", imageUrl);
      setGlobalState("loading", {
        show: true,
        msg: "Creating NFT metadata...",
      });

      setGlobalState("loading", {
        show: true,
        msg: "Minting NFT...",
      });

      // Mint NFT with metadata URI
      const nft = {
        title: formData.title,
        price: formData.price,
        description: formData.description,
        file: imageUrl,
      };

      // Call mint function (you'll need to implement this)
      await mintNFT(nft);

      resetForm();
      setAlert("NFT minted successfully!", "green");
      // window.location.reload();
    } catch (error) {
      console.error("Error minting NFT:", error);
      setAlert("Minting failed: " + error.message, "red");
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      price: "",
      file: null,
    });
    setImgBase64(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const closeModal = () => {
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
            <p className="font-semibold">Add NFT</p>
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
            <label htmlFor={"file-upload"} className="block">
              <span className="sr-only">Choose Profile Photo</span>
              <input
                ref={fileInputRef}
                id="file-upload"
                className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold hover:file:bg-[#1d2631] focus:outline-none cursor-pointer focus:ring-0"
                type="file"
                accept={"image/png,image/jpeg,image/gif,image/webp"}
                onChange={handleFileChange}
                required
              />
            </label>
          </div>
          <div className="flex justify-between items-center bg-gray-800 rounded-xl mt-5">
            <input
              className="block w-full text-sm text-slate-500 bg-transparent border-0 cursor-pointer focuds:bo- focus:outline-none focus:ring-0"
              type="text"
              placeholder="Title"
              name="title"
              required
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
            />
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
          <div className="flex justify-between items-center bg-gray-800 rounded-xl mt-5">
            <textarea
              className="block w-full text-sm text-slate-500 bg-transparent border-0 cursor-pointer focuds:bo- focus:outline-none focus:ring-0 h-20 resize-none"
              type="text"
              placeholder="Description"
              name="description"
              required
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
            ></textarea>
          </div>
          <button className="flex justify-center items-center w-full text-md shadow-lg shadow-black text-white text-sm bg-[#e32970] hover:bg-[#bd255f] cursor-pointer rounded-full p-2 mt-5">
            Mint Now
          </button>
        </form>
      </div>
    </div>
  );
};
export default CreateNft;
