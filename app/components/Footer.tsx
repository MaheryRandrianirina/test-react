import { PrimaryButton, SecondaryButton } from "./ui/buttons";
import { FaCalendarAlt } from "react-icons/fa";
import { FaArrowDown } from "react-icons/fa";
import Image from "next/image";

export const Footer = () => {
    return (
        <div className="flex flex-col sm:flex-row justify-center gap-y-4 gap-x-6 sm:gap-y-0 relative">
            <PrimaryButton>
                <FaCalendarAlt/>
                <p>Prendre RDV</p>
            </PrimaryButton>
            <div className="hidden sm:block sm:absolute sm:top-full sm:-left-12">
                <Image src="/images/3_Un_Ptit_Click.png" alt="" height={150} width={200}/>
            </div>
            <SecondaryButton>
                <p>Découvrir nos projets</p>
                <FaArrowDown/>
            </SecondaryButton>
        </div>
    );
};