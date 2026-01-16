import { ReactNode } from "react";

export const Button = ({children, className=""}: {children: ReactNode, className?:string}) => {
    return (
        <button className={className + " cursor-pointer font-extrabold text-xl rounded-lg flex items-center gap-x-4 py-6 px-10"}>
            {children}
        </button>
    );
};

export const PrimaryButton = ({children}: {children: ReactNode})=>{
    return <Button className="bg-emerald-400 text-black hover:bg-emerald-500">{children}</Button>
}

export const SecondaryButton = ({children}: {children: ReactNode})=>{
    return <Button className="text-emerald-400 ring-2 ring-emerald-400 hover:bg-emerald-600 hover:text-black transition">{children}</Button>
}