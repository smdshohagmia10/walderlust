import Image from "next/image";
import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <nav className="flex  gap-5 p-5 justify-between">
      <div className="flex list-none gap-5">
        <li>
          <Link href={"/"}>Home</Link>
        </li>
        <li>
          <Link href={"/destinations"}>Destinations</Link>
        </li>
        <li>
          <Link href={"/mybookings"}>My Bookings</Link>
        </li>
        <li>
          <Link href={"/add-destination"}>Add Destination</Link>
        </li>
      </div>
      <div>
        <Image src="/assets/Wanderlast.png" alt="Wanderlast" width={150} height={50} className="w-auto h-auto" />
      </div>

      <div className="flex gap-5 list-none">
         <li>
          <Link href={"/profile"}>Profile</Link>
        </li>
         <li>
          <Link href={"/login"}>Log in</Link>
        </li>
         <li>
          <Link href={"/signup"}>Sign Up</Link>
        </li>
      </div>
    </nav>
  );
};

export default Navbar;
