import Image from "next/image";
 import { Button } from "@/components/ui/button"
import {LogIn, Menu, Play} from "lucide-react"
 import NavigationMenuDemo from "./nav-menu.jsx"
 
 import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
    navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import Link from "next/link";

export default function Home() {
  return (
    <div >
              <header className="flex h-16 items-center justify-between bg-white px-4 shadow-md border-b">
                  {/* Logo */}
                  <a
                      className="text-2xl sm:text-3xl font-medium text-black"
                      href="/"
                      style={{ fontFamily: "Anta" }}
                  >
                      STEALTH
                   </a>
      
                  {/* Desktop Navigation */}
                  <div className="hidden md:flex items-center gap-2 ml-4">
                      {/*<NavigationMenuDemo />*/}
                      <Link href={'/'} variant="ghost" ><Button  >HOME</Button></Link>
                      <Link href={'/explore'}><Button variant="ghost"  >CONTENT LIBRARY</Button></Link>
                      <Link href={'/explore'}><Button variant="ghost" >LIVE LEARNING</Button></Link>

                        </div>
      
                  {/* Right-side button */}
                  <div className="hidden md:flex items-center gap-2 ml-auto">
                       <a href={`/dashboard`}>
                          <Button variant="secondary" className="bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-black-700 hover:to-black-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] ">
                              <Play />  GET STARTED
                          </Button>
                      </a>  
      
                  </div>
      
                  {/* Mobile Hamburger */}
                  <div className="flex md:hidden ml-auto">
            <a href={`/signin`}>
                          <Button variant="secondary">
                              <Play />
                          </Button>
                      </a>  
      
                  </div>
              </header>
    </div>
  );
}
