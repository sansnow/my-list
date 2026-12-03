
import Link from "next/link";


export default async function Home() {


  
  return (
    <div className="text-3xl h-screen overflow-hidden">
      home page
      <Link href={"/dashboard"}>dashboard</Link>
    </div>
  );
}
