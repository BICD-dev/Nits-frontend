import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import AnimatedRoutes from "./routes/AnimatedRoutes";
const App = () => {
  return ( 
    <div className="App">
      <Navbar/>
        <AnimatedRoutes/>
        <Footer/>
      </div>
   );
}

export default App;