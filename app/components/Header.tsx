import Image from "next/image"

export const Header = () => {
    return (
        <div className="shadow-lg shadow-teal-500/50 flex items-center rounded-full bg-white gap-x-2 sm:gap-x-6 p-4 sm:p-8 text-left text-black font-extrabold uppercase">
            <Image src="/images/2_Logo_Bulle.png" alt="" height={48} width={48}/>
            <p className="md:text-3xl sm:text-2xl text-xl">Créer un site web <span className="underline">vraiment</span> unique</p>
        </div>
    );
};
    