import { useContext, useState } from "react";
import { Avatar, Button, Dropdown, Label } from "@heroui/react";
import { Home, User, MessageSquare, Menu, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../../context/userDataContext";
import { authContext } from "../../context/AuthContext";
import { useQueryClient } from "@tanstack/react-query";

export default function Navbar() {


  const {userData} = useContext(UserContext);

  const {setToken} = useContext(authContext);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigate = useNavigate();

  const query = useQueryClient();

  function logoutSystem() {
    localStorage.removeItem("token");
    setToken(null);
    navigate("/auth/login");
    query.removeQueries({queryKey: ['userData']});
  }

  return (
    <header className="w-full bg-white border-b relative shadow-sm">
      <div className="w-full py-3 px-4 md:px-8 flex items-center justify-between">
        {/* الجزء الأيسر: الشعار وزر الموبايل */}
        <div className="flex items-center gap-3">
          <button
            className="md:hidden p-1 text-slate-600 hover:text-slate-900 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <div className="flex items-center justify-center bg-[#0d2a5c] text-white font-bold rounded-xl h-10 md:h-11 px-3 text-sm md:text-base tracking-wide whitespace-nowrap shrink-0">
            ROUTE
          </div>
          <p className="font-bold text-lg md:text-xl text-[#0d2a5c] hidden sm:block">
            Route Posts
          </p>
        </div>

        {/* الجزء الأوسط: التنقل (desktop only) */}
        <nav className="hidden md:flex gap-1 bg-slate-50 border border-slate-200/60 p-1.5 rounded-full shadow-sm">
          <Link to="/Feed">
          <Button
            variant="tertiary"
            className="rounded-full bg-white text-blue-600 shadow-sm font-semibold px-5 hover:bg-white inline-flex items-center gap-2"
          >
            <Home size={18} strokeWidth={2.5} />
            Feed
          </Button>
          </Link>
          <Link to="/Profile">
            <Button
              variant="tertiary"
              className="rounded-full text-slate-600 font-semibold px-5 hover:bg-slate-100/50 inline-flex items-center gap-2"
            >
              <User size={18} strokeWidth={2.5} />
            Profile
          </Button>
          </Link>
          <Link to="/Notification">
            <Button
              variant="tertiary"
              className="rounded-full text-slate-600 font-semibold px-5 hover:bg-slate-100/50 inline-flex items-center gap-2"
            >
              <MessageSquare size={18} strokeWidth={2.5} />
              Notifications
            </Button>
          </Link>
        </nav>

        {/* الجزء الأيمن: dropdown in desktop */}
        <div>
          <Dropdown>
            <Button
              aria-label="Menu"
              variant="secondary"
              className="hidden md:flex items-center gap-2"
            >
              {/* الصورة */}
              <Avatar size="sm" className="w-7 h-7 border border-slate-200">
                <Avatar.Image
                  src={userData?.photo}
                  alt="Youssef"
                />
                <Avatar.Fallback>Y</Avatar.Fallback>
              </Avatar>

              {/* الاسم */}
              <span>{userData?.name}</span>
            </Button>

            <Dropdown.Popover>
              <Dropdown.Menu onAction={(key) => console.log(`Selected: ${key}`)}>
                <Dropdown.Item id="copy-link" textValue="Copy link">
                  <Link to="/Profile">
                    <Label>Profile</Label>
                  </Link>
                </Dropdown.Item>
                <Dropdown.Item id="edit-file" textValue="Edit file">
                  <Label>Settings</Label>
                </Dropdown.Item>
                <Dropdown.Item onClick={logoutSystem}
                  id="delete-file"
                  textValue="Delete file"
                  variant="danger"
                >
                  <Label >LogOut</Label>
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown.Popover>
          </Dropdown>
        </div>
      </div>

      {/* قائمة الموبايل */}
      {isMobileMenuOpen && (
        <div className="md:hidden px-4 pb-4 pt-2 border-t border-slate-100 bg-slate-50 flex flex-col gap-2">
          
          <Link to="/Feed">
            <Button
              variant="primary"
              className="bg-white text-blue-600 shadow-sm w-full justify-start gap-3"
            >
              <Home size={18} strokeWidth={2.5} />
              Feed
            </Button>
          </Link>
          <Link to="/Profile">
            <Button
              variant="tertiary"
              className="text-slate-600 w-full justify-start gap-3 hover:bg-slate-200/50"
            >
              <User size={18} strokeWidth={2.5} />
              Profile
            </Button>
          </Link>
          <Link to="/Notification">
            <Button
              variant="tertiary"
              className="text-slate-600 w-full justify-start gap-3 hover:bg-slate-200/50"
            >
              <MessageSquare size={18} strokeWidth={2.5} />
              Notifications
            </Button>
          </Link>
        </div>
      )}
    </header>
  );
}