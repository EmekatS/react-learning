import Button from "./Button";
import { api_links, nav_links } from "../constants";
import { useState } from "react";
import { useColor } from "../Context";
import { Link } from "react-router";

function Nav(){
    const {color, setColor} = useColor();
    const {isDropped, setIsDropped} = useState(false);

    const change_bg = (e) => {
      setColor(e.target.value);
    }

    return(
        <>
          <header className="transparent flex justify-between items-center px-30 py-4 text-white w-full max-sm:px-10">
            <h1 className="text-3xl font-extrabold" style={{color: color}}>Logo</h1>
            <button className="hidden max-sm:flex flex-col justify-center items-center space-y-1 border-1 border-[#8e8e8e] px-4 py-2">
              <div className="w-5 h-[1px] bg-black"></div>
              <div className="w-5 h-[1px] bg-black"></div>
              <div className="w-5 h-[1px] bg-black"></div>
            </button>
            <nav className="flex gap-12 items-center max-sm:hidden">
              <div className="flex justify-between gap-6">
                {nav_links.map((link) => (
                  <Link key={link.id} to={link.id} className="text-[var(--text)] font-mono">{link.title}</Link>
                ))}
                <Link to="/apis" className="text-[var(--text)] font-mono">APIs</Link>
                <form action="#">
                  <input type="color" onChange={change_bg} value={color} />
                </form>
                <p></p>
              </div>
              <Button context = {"Login"} />
            </nav>
          </header>
          <div className={`${isDropped ? "flex" : "hidden"} absolute bg-gray-300 w-fit p-4 rounded-md flex-col px-20 left-190`}>
            {api_links.map((link) => (
              <Link key={link.id} to={link.id} className="text-[var(--text)] font-mono">{link.title}</Link>
            ))}
          </div>
        </>
    )
}

export default Nav;