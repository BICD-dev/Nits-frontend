import phone from "../assets/phone.png";
import wand from "../assets/wand.png";
const Home = () => {
  return (
    <div className="h-fit w-full poppins-regular">
      {/* section 1 */}
      <div className="bg-purple-700   flex flex-col md:flex-row items-center justify-between gap-10 py-[10rem] px-4 md:px-16 ">
        <div className="flex flex-col gap-10 w-full justify-start">
          <h1 className="text-6xl text-white poppins-bold flex flex-col gap-4">
            <span>Send Secret</span>
            <span>Anonymous Messages</span>
            <span>Online</span>
          </h1>
          <p className="text-sm text-justify text-white leading-6 font-light w-3/5">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptate,
            repellat! Eum commodi quae ipsam omnis! Aliquam fugiat earum
            consectetur, neque error reprehenderit quia adipisci qui eveniet
            natus quibusdam velit odit. Lorem ipsum dolor sit amet consectetur
            adipisicing elit. Eum libero dignissimos at ratione quaerat possimus
            pariatur repellat quod! Maxime eligendi sequi commodi aliquam enim
            natus quos ad? Animi, praesentium sint?
          </p>
          <button className="bg-white text-black w-fit py-2 px-4 rounded-sm cursor-pointer text-sm">
            Download Now
          </button>
        </div>

        <div className="hidden md:block ">
          <img src={phone} alt="phone" className="w-[15rem] h-auto " />
        </div>
      </div>
      {/* section 2 */}
      <div className="mb-10">
        <div className="flex flex-col items-center justify-center gap-8 pt-[10rem] px-10 mb-16">
          <h1 className="text-black text-4xl poppins-bold poppins-regular">
            Why Choose Nits?
          </h1>
          <p className="text-sm text-black text-center poppins-light">
            Our Anonymous Messaging App comes along with many great features.
            Here we are going to list some of them. Have a look below.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 px-10">
          <div className="flex flex-col items-start shadow-lg rounded-md py-10 px-11">
            <img src={wand} alt="wand" className="w-12 h-12 mb-4" />
            <h1 className="text-black text-2xl font-semibold poppins-regular">
              Anonymous
            </h1>
            <p className="text-sm text-gray-600 text-justify mt-4">
              Our Platform ensures your privacy so that you stay anonymous
              everytime you send someone a secret message. You are anonymous
              until you ever choose to reveal your identity.
            </p>
          </div>
          <div className="flex flex-col items-start shadow-lg rounded-md py-10 px-11">
            <img src={wand} alt="phone" className="w-12 h-12 mb-4" />
            <h1 className="text-black text-2xl font-semibold poppins-regular">
              Secure
            </h1>
            <p className="text-sm text-gray-600 text-justify mt-4">
              Safety of our users using this anonymous messaging platform is
              very important for us. We have got reporting systems so that you
              can report anything that you do not like to see.
            </p>
          </div>
          <div className="flex flex-col items-start shadow-lg rounded-md py-10 px-11">
            <img src={wand} alt="wand" className="w-12 h-12 mb-4" />
            <h1 className="text-black text-2xl font-semibold poppins-regular">
              User-Friendly
            </h1>
            <p className="text-sm text-gray-600 text-justify mt-4">
              We are constantly working on Nits as a platform to make it as user
              friendly as possible. As of now you can just download our app,
              fill in your username & pass to get started.
            </p>
          </div>
        </div>
      </div>
      {/* section 3 */}
      <div className="flex flex-col items-center justify-center gap-8 py-[8rem] px-10 text-white bg-purple-700  ">
        <h1 className=" text-4xl poppins-semibold">Download Nits Today</h1>
        <p className="poppins-light text-center text-sm mb-8 w-4/5">Kubool is easy to use, &larr;5MB in size, and fun to play with! Simply download the app and get started with Kubool now. After you download the app, easily create your account and share the profile link with friends to get going.
Receive anonymous messages from friends online!</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center ">
            <button className="bg-transparent cursor-pointer hover:bg-white hover:text-black transform border border-white py-2 px-4 transition-colors duration-300">
            Available on Play Store
            </button>
          <button className="bg-transparent cursor-pointer hover:bg-white hover:text-black transform border border-white py-2 px-4 transition-colors duration-300">
            Available on App Store
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
