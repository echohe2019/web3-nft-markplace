import timelessLogo from "../assets/timeless.png";
const menuList = ["Market", "Artist", "Features", "Community"];
import { connectWallet } from "../Blockchain.service";
import { useGlobalState, truncate } from "../store";
const Header = () => {
  const [connectedAccount] = useGlobalState("connectedAccount");
  return (
    <div className="w-4/5 flex justify-between items-center py-4 mx-auto">
      <div className="md:flex-[0.5] flex-initial justify-center items-center">
        <img src={timelessLogo} alt="logo" className="w-32 cursor-pointer" />
      </div>
      <ul className="md:flex-[0.5] text-white hidden list-none flex-row md:flex justify-between items-center flex-initial">
        {menuList.map((item, index) => (
          <li
            className="mx-4 cursor-pointer"
            key={item + index * Math.random()}
          >
            {item}
          </li>
        ))}
      </ul>

      {connectedAccount ? (
        <button
          className="shadow-xl shadow-black text-white
        bg-[#e32970] hover:bg-[#bd255f] md:text-xs p-2
          rounded-full cursor-pointer"
        >
          {truncate(connectedAccount, 4, 4, 11)}
        </button>
      ) : (
        <button
          className="shadow-xl shadow-black text-white
        bg-[#e32970] hover:bg-[#bd255f] md:text-xs p-2
          rounded-full cursor-pointer"
          onClick={connectWallet}
        >
          Connect Wallet
        </button>
      )}
    </div>
  );
};

export default Header;
