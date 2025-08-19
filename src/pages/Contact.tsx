import connect from "../assets/connect.png";

const ContactPage = () => {
    return ( 
        <div className="bg-gradient-to-r to-[#e216fb] from-[#5096e8] py-[10rem] px-4 md:px-10 flex items-center justify-center w-full ">
            <div className="flex flex-col items-center border-none bg-[#250933] rounded-lg py-10 px-4 md:px-11 md:w-3/5 h-fit ">
                <img src={connect} alt="connect" />
                <h1  className="poppins-bold my-4 text-white text-4xl">Contact Us</h1>
                <button className="capitalize rounded-full bg-gradient-to-r from-purple-500 to-cyan-400 transition-color hover:from-cyan-400 hover:to-purple-500 text-white py-4 px-4 cursor-pointer ">Frequently asked questions</button>
                <section className=" rounded-sm my-6 bg-[#fff3cd] p-4 text-sm">
                    <p className="leading-7">Please see the <b>Frequently Asked Questions</b> first given above before contacting us about Password Reset, Account Deactivation, etc. All queries which are already stated in FAQ section will be ignored until further notice.</p>
                </section>
                <section className="text-md  text-gray-300">
                    <p>You can contact us using the following social media platforms listed down below:</p>
                    <p className="">
                        Facebook: <a href="https://www.facebook.com/bright/" target="_blank" className="text-gray-500 hover:text-blue-900">@bright</a> 
                    </p>
                </section>
            </div>
        </div>
     );
}
 
export default ContactPage;