import { Outlet } from "react-router-dom";
import AuthIntro from "../../component/Authintro/Authintro";

export default function AuthLayOut() {
  return (
    <main className="bg-second min-h-screen py-10">
      <div className="container md:w-[80%] mx-auto">
        <div className="grid md:grid-cols-2 gap-x-20">
          <div>
            <AuthIntro />
          </div>
          <div >
            <Outlet />
          </div>
        </div>
      </div>
    </main>
  )
}
