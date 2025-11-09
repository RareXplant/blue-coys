import Link from "next/link";

export function Navigation() {
    return (
        <div className="md:flex pt-12 hidden justify-between">
            <div className="w-[40%] flex text-md pl-8 gap-x-8">
                <Link href={'#'} className="hover:text-[#d4ff1f]">Home</Link>
                <Link href={'/about'} className="hover:text-[#d4ff1f]">About</Link>
                <Link href={'/services'} className="hover:text-[#d4ff1f]">Services</Link>
                <Link href={'/contact-us'} className="hover:text-[#d4ff1f]">Contact Us</Link>
            </div>
            <button className="bg-[#d4ff1f] text-black py-3 px-12">
                GET A QUOTE
            </button>
        </div>
    )
}