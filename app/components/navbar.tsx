import Link from "next/link";

export default function Navbar() {
    return (
        <div className="h-14 w=full border-b flex px-5 items-center justify-between fixed bg-background z-10">
             <Link href="/">
                <h1 className="text-lg font-semibold tracking-tight"> Agast setiawan</h1>
             </Link>

             <div className="flex gab-x-s">
                <Link href="/" className="hover:underline">home</Link>
                <Link href="project" className="hover:underline"></Link>
             </div>
        </div>
    );
}