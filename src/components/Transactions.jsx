import {BiTransfer} from "react-icons/bi";
import {MdOpenInNew} from "react-icons/md";

const Transactions = () => {
    return (
        <div className="bg-[#151c25]">
            <div className="w-4/5 py-10 mx-auto">
                <h4 className="text-white text-3xl font-bold uppercase text-gradient">Latest Transactions</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-4 lg:gap-3 py-2.5">
                    {Array(3).fill().map((nft, i) => (
                        <Transaction key={i+Math.random()} tx={i+1}/>
                    ))}
                </div>

                <div className='text-center my-5'>
                    <button
                        className="shadow-lg shadow-black text-white text-sm bg-[#e32970] hover:bg-[#bd255f] cursor-pointer rounded-full px-1.5 py-2"
                    >
                        Load More
                    </button>
                </div>
            </div>
        </div>
    )
}

const Transaction = ({tx}) => (
    <div className='items-center flex justify-between border border-pink-500 text-gray-400 w-full shadow-black rounded-md overflow-hidden bg-gray-800 my-2 p-3'>
        <div className='rounded-md shadow-sm shadow-pink-500 p-2'>
            <BiTransfer/>
        </div>
        <div>
            <h4 className='text-white font-bold'>#{tx}Fund Transfered</h4>
            <small className='text-sm flex justify-start items-center'>
                <span className='mr-1'>Receives by</span>
                <a className='text-pink-500' href='#' target={'_blank'}>0x31....037e</a>
                <MdOpenInNew/>
            </small>

        </div>
        <p className='text-sm font-semibold'>0.32ETH</p>
    </div>
)

export default Transactions
