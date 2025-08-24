
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { auth } from "@/lib/auth";
import { authClient } from "@/lib/auth-client";
import HomeView from "@/modules/home/ui/views/home-view";
import { caller } from "@/trpc/server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

const Page = async() => {
  //const greeting = await caller.hello({text: "Capybara Servidor"})
  const session = await auth.api.getSession({
    headers: await headers()
  })
  console.log(session);
  if(!session){
    redirect("/sign-in");
  }
  return (
    <HomeView />
    
  );
}

export default Page;
