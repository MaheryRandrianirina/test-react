import {Header} from "@/app/components/Header";
import {Body} from "@/app/components/Body";
import {Footer} from "@/app/components/Footer";

export default function Home() {
  return (
    <div className="container min-h-screen px-4 sm:px-0 py-20 sm:py-auto flex flex-col justify-center items-center gap-y-10 text-center  sm:w-3/4 mx-auto">
      <Header />
      <Body />
      <Footer/>
    </div>
  );
}
