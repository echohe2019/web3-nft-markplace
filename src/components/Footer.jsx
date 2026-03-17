import timelessLogo from '../assets/timeless.png'

const footerList = ['Market','Artist','Features','Community']
const Footer = () => (
    <div className="w-full flex md:justify-center justify-between items-center flex-col p-4 gradient-bg-footer">
        <div className="w-full flex sm:flex-row flex-col justify-between items-center my-4">
            <div className="flex flex-[0.25] justify-center items-center">
                <img src={timelessLogo} alt="logo" className="w-32" />
            </div>
            <div className="flex flex-1 justify-evenly items-center flex-wrap sm:mt-0 mt-5 w-full">
                {footerList.map((item, index) => (
                    <p key={index} className="text-white text-base text-center mx-2 cursor-pointer">
                        {item}
                    </p>
                ))}
            </div>
            <div className="flex flex-[0.25] justify-center items-center">
                <p className="text-white text-right text-xs">
                    &copy;2022 All rights reserved
                </p>
            </div>
        </div>
    </div>
)

export default Footer
