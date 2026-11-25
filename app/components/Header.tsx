import Link from "next/link"

export default function Header() {
  return (
    <header className="w-full h-30 flex justify-center">
      <div className="w-8/9 h-full flex items-center justify-between">
        <div>
            <Link href={"/"}>
                <h1>ALEJANDRO GUERRERO</h1>
                <div>WEB DEVELOPER</div>
            </Link>
        </div>
        <div>
            <Link href={"/about"}>
                <h2>ABOUT</h2>
            </Link>
        </div>
      </div>
    </header>
  );
}
