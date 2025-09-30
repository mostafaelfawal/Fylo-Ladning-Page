import GetStarted from "./components/GetStarted";
import Header from "./components/Header";
import Services from "./components/Services";
import FyloWorks from "./components/FyloWorks";
import Comments from "./components/Comments";
import EnterFylo from "./components/EnterFylo";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="bg-main-background text-white min-h-screen">
      <Header />
      <main className="text-center flex flex-col justify-center gap-20">
        <GetStarted />
        <Services />
        <FyloWorks />
        <Comments />
        <EnterFylo />
      </main>
      <Footer />
    </div>
  );
}
