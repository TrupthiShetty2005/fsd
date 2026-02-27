import { ModeToggle } from "@/components/mode-toggle";
import Image from "next/image";
import {
  ClerkProvider,
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
}from '@clerk/nextjs'

export default function Home() {
  return (
    <>
      <ModeToggle />
      hey this is new page
       <Image
                    className="dark:invert"
                    src="/next.svg"
                    alt="Next.js logo"
                    width={100}
                    height={20}
                    priority
                  />
                  <SignedOut>
                      <SignInButton />
                      <SignUpButton>
                        <button className="bg-[#6c47ff] text-white rounded-full font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 cursor-pointer">
                          Sign Up
                        </button>
                      </SignUpButton>
                    </SignedOut>
                    {/* Show the user button when the user is signed in */}
                    <SignedIn>
                      <UserButton />
                      You can only view this once signed in
                    </SignedIn>
          </>
   
  );
}