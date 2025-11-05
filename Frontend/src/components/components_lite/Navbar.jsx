// import React from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
// import { Avatar, AvatarImage } from "../ui/avatar";
// import { Button } from "../ui/button";
// import { LogOut, User2 } from "lucide-react";
// import { useDispatch, useSelector } from "react-redux";
// import { toast } from "sonner";
// import axios from "axios"; // Import axios
// import { setUser } from "@/redux/authSlice";
// import { USER_API_ENDPOINT } from "@/utils/data";

// const Navbar = () => {
//   const { user } = useSelector((store) => store.auth);
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const logoutHandler = async () => {
//     try {
//       const res = await axios.post(`${USER_API_ENDPOINT}/logout`, {
//         withCredentials: true,
//       });
//       if (res && res.data && res.data.success) {
//         dispatch(setUser(null));
//         navigate("/");
//         toast.success(res.data.message);
//       } else {
//         console.error("Error logging out:", res.data);
//       }
//     } catch (error) {
//       console.error("Axios error:", error);
//       if (error.response) {
//         console.error("Error response:", error.response.data);
//       }
//       toast.error("Error logging out. Please try again.");
//     }
//   };
//   return (
//     <div className="bg-white">
//       <div className="flex items-center justify-between mx-auto max-w-7xl h-16">
//         <div>
//           <h1 className="text-2xl font-bold">
//             <span className="text-[#6B3AC2]"> Job </span>{" "}
//             <span className="text-[#FA4F09]">Portal</span>
//           </h1>
//         </div>
//         <div className="flex items-center gap-10">
//           <ul className="flex font-medium items-center gap-6">
//             {user && user.role === "Recruiter" ? (
//               <>
//                 <li>
//                   <Link to={"/admin/companies"}>Companies</Link>
//                 </li>
//                 <li>
//                   <Link to={"/admin/jobs"}>Jobs</Link>
//                 </li>
//               </>
//             ) : (
//               <>
//                 <li>
//                   {" "}
//                   <Link to={"/Home"}>Home</Link>
//                 </li>
//                 <li>
//                   {" "}
//                   <Link to={"/Browse"}>Browse</Link>{" "}
//                 </li>
//                 <li>
//                   {" "}
//                   <Link to={"/Jobs"}>Jobs</Link>
//                 </li>
//                 <li>
//                   {" "}
//                   <Link to={"/Creator"}>About</Link>
//                 </li>
//               </>
//             )}
//           </ul>
//           {!user ? (
//             <div className=" flex items-center gap-2">
//               <Link to={"/login"}>
//                 {" "}
//                 <Button variant="outline">Login</Button>
//               </Link>
//               <Link to={"/register"}>
//                 {" "}
//                 <Button className="bg-red-600  hover:bg-red-700">
//                   Register
//                 </Button>
//               </Link>
//             </div>
//           ) : (
//             <Popover>
//               <PopoverTrigger asChild>
//                 <Avatar className="cursor-pointer">
//                   <AvatarImage
//                     src={user?.profile?.profilePhoto}
//                     alt="@shadcn"
//                   />
//                 </Avatar>
//               </PopoverTrigger>
//               <PopoverContent className="w-80">
//                 <div className="flex items-center gap-4 space-y-2">
//                   <Avatar className="cursor-pointer">
//                     <AvatarImage
//                       src={user?.profile?.profilePhoto}
//                       alt="@shadcn"
//                     />
//                   </Avatar>
//                   <div>
//                     <h3 className="font-medium">{user?.fullname}</h3>
//                     <p className="text-sm text-muted-foreground">
//                       {user?.profile?.bio}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex flex-col my-2 text-gray-600  ">
//                   {user && user.role === "Student" && (
//                     <div className="flex w-fit items-center gap-2 cursor-pointer">
//                       <User2></User2>
//                       <Button variant="link">
//                         {" "}
//                         <Link to={"/Profile"}> Profile</Link>{" "}
//                       </Button>
//                     </div>
//                   )}

//                   <div className="flex w-fit items-center gap-2 cursor-pointer">
//                     <LogOut></LogOut>
//                     <Button onClick={logoutHandler} variant="link">
//                       Logout
//                     </Button>
//                   </div>
//                 </div>
//               </PopoverContent>
//             </Popover>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Navbar;


import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Avatar, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { LogOut, User2, Menu, X, Home, Search, Briefcase, User } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import axios from "axios";
import { setUser } from "@/redux/authSlice";
import { USER_API_ENDPOINT } from "@/utils/data";

const Navbar = () => {
  const { user } = useSelector((store) => store.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const logoutHandler = async () => {
    try {
      const res = await axios.post(`${USER_API_ENDPOINT}/logout`, {
        withCredentials: true,
      });
      if (res && res.data && res.data.success) {
        dispatch(setUser(null));
        navigate("/");
        toast.success(res.data.message);
        setIsMobileMenuOpen(false);
      } else {
        console.error("Error logging out:", res.data);
      }
    } catch (error) {
      console.error("Axios error:", error);
      if (error.response) {
        console.error("Error response:", error.response.data);
      }
      toast.error("Error logging out. Please try again.");
    }
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <div className={`bg-white/95 backdrop-blur-md sticky top-0 z-50 transition-all duration-300 ${
      scrolled ? "shadow-lg border-b border-gray-200/50" : ""
    }`}>
      <div className="flex items-center justify-between mx-auto max-w-7xl h-16 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div className="flex items-center">
          <Link to="/" onClick={closeMobileMenu}>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-[#6B3AC2] to-[#FA4F09] bg-clip-text text-transparent">
              Job Portal
            </h1>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex font-medium items-center gap-6">
            {user && user.role === "Recruiter" ? (
              <>
                <li>
                  <Link 
                    to="/admin/companies" 
                    className="text-gray-700 hover:text-[#6B3AC2] transition-colors duration-200 font-medium px-3 py-2 rounded-lg hover:bg-gray-50"
                  >
                    Companies
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/admin/jobs" 
                    className="text-gray-700 hover:text-[#6B3AC2] transition-colors duration-200 font-medium px-3 py-2 rounded-lg hover:bg-gray-50"
                  >
                    Jobs
                  </Link>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link 
                    to="/Home" 
                    className="flex items-center gap-2 text-gray-700 hover:text-[#6B3AC2] transition-colors duration-200 font-medium px-3 py-2 rounded-lg hover:bg-gray-50"
                  >
                    <Home size={16} />
                    Home
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/Browse" 
                    className="flex items-center gap-2 text-gray-700 hover:text-[#6B3AC2] transition-colors duration-200 font-medium px-3 py-2 rounded-lg hover:bg-gray-50"
                  >
                    <Search size={16} />
                    Browse
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/Jobs" 
                    className="flex items-center gap-2 text-gray-700 hover:text-[#6B3AC2] transition-colors duration-200 font-medium px-3 py-2 rounded-lg hover:bg-gray-50"
                  >
                    <Briefcase size={16} />
                    Jobs
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/Creator" 
                    className="flex items-center gap-2 text-gray-700 hover:text-[#6B3AC2] transition-colors duration-200 font-medium px-3 py-2 rounded-lg hover:bg-gray-50"
                  >
                    <User size={16} />
                    About
                  </Link>
                </li>
              </>
            )}
          </ul>

          {/* Auth Buttons */}
          {!user ? (
            <div className="flex items-center gap-3">
              <Link to="/login">
                <Button 
                  variant="outline" 
                  className="border-[#6B3AC2] text-[#6B3AC2] hover:bg-[#6B3AC2] hover:text-white transition-all duration-200 font-medium"
                >
                  Login
                </Button>
              </Link>
              <Link to="/register">
                <Button className="bg-gradient-to-r from-[#FA4F09] to-[#FF6B35] hover:from-[#E44608] hover:to-[#E55A2B] text-white font-medium shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105">
                  Register
                </Button>
              </Link>
            </div>
          ) : (
            <Popover>
              <PopoverTrigger asChild>
                <Avatar className="cursor-pointer border-2 border-gray-200 hover:border-[#6B3AC2] transition-all duration-200 hover:scale-105">
                  <AvatarImage
                    src={user?.profile?.profilePhoto}
                    alt={user?.fullname || "User"}
                    className="object-cover"
                  />
                </Avatar>
              </PopoverTrigger>
              <PopoverContent className="w-80 border border-gray-200/60 shadow-xl bg-white/95 backdrop-blur-md">
                <div className="flex items-center gap-4 space-y-2">
                  <Avatar className="cursor-pointer border-2 border-[#6B3AC2]">
                    <AvatarImage
                      src={user?.profile?.profilePhoto}
                      alt={user?.fullname || "User"}
                    />
                  </Avatar>
                  <div>
                    <h3 className="font-semibold text-gray-900">{user?.fullname}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {user?.profile?.bio || "Welcome to Job Portal"}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col my-4 gap-2">
                  {user && user.role === "Student" && (
                    <Link to="/Profile" className="w-full">
                      <Button variant="ghost" className="w-full justify-start gap-3 text-gray-700 hover:text-[#6B3AC2] hover:bg-gray-50">
                        <User2 size={18} />
                        Profile
                      </Button>
                    </Link>
                  )}

                  <Button 
                    onClick={logoutHandler} 
                    variant="ghost" 
                    className="w-full justify-start gap-3 text-gray-700 hover:text-red-600 hover:bg-red-50"
                  >
                    <LogOut size={18} />
                    Logout
                  </Button>
                </div>
              </PopoverContent>
            </Popover>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center gap-2">
          {user && (
            <Avatar className="cursor-pointer border-2 border-gray-200 mr-2">
              <AvatarImage
                src={user?.profile?.profilePhoto}
                alt={user?.fullname || "User"}
              />
            </Avatar>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-gray-700 hover:text-[#6B3AC2] hover:bg-gray-100"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-gray-200/50 shadow-lg">
          <div className="px-4 py-6 space-y-4">
            {/* Navigation Links */}
            <div className="space-y-3">
              {user && user.role === "Recruiter" ? (
                <>
                  <Link 
                    to="/admin/companies" 
                    onClick={closeMobileMenu}
                    className="flex items-center gap-3 text-gray-700 hover:text-[#6B3AC2] transition-colors duration-200 font-medium p-3 rounded-lg hover:bg-gray-50"
                  >
                    <Briefcase size={20} />
                    Companies
                  </Link>
                  <Link 
                    to="/admin/jobs" 
                    onClick={closeMobileMenu}
                    className="flex items-center gap-3 text-gray-700 hover:text-[#6B3AC2] transition-colors duration-200 font-medium p-3 rounded-lg hover:bg-gray-50"
                  >
                    <Briefcase size={20} />
                    Jobs
                  </Link>
                </>
              ) : (
                <>
                  <Link 
                    to="/Home" 
                    onClick={closeMobileMenu}
                    className="flex items-center gap-3 text-gray-700 hover:text-[#6B3AC2] transition-colors duration-200 font-medium p-3 rounded-lg hover:bg-gray-50"
                  >
                    <Home size={20} />
                    Home
                  </Link>
                  <Link 
                    to="/Browse" 
                    onClick={closeMobileMenu}
                    className="flex items-center gap-3 text-gray-700 hover:text-[#6B3AC2] transition-colors duration-200 font-medium p-3 rounded-lg hover:bg-gray-50"
                  >
                    <Search size={20} />
                    Browse
                  </Link>
                  <Link 
                    to="/Jobs" 
                    onClick={closeMobileMenu}
                    className="flex items-center gap-3 text-gray-700 hover:text-[#6B3AC2] transition-colors duration-200 font-medium p-3 rounded-lg hover:bg-gray-50"
                  >
                    <Briefcase size={20} />
                    Jobs
                  </Link>
                  <Link 
                    to="/Creator" 
                    onClick={closeMobileMenu}
                    className="flex items-center gap-3 text-gray-700 hover:text-[#6B3AC2] transition-colors duration-200 font-medium p-3 rounded-lg hover:bg-gray-50"
                  >
                    <User size={20} />
                    About
                  </Link>
                </>
              )}
            </div>

            {/* Auth Buttons for Mobile */}
            {!user ? (
              <div className="flex flex-col gap-3 pt-4 border-t border-gray-200">
                <Link to="/login" onClick={closeMobileMenu}>
                  <Button 
                    variant="outline" 
                    className="w-full border-[#6B3AC2] text-[#6B3AC2] hover:bg-[#6B3AC2] hover:text-white transition-all duration-200 font-medium"
                  >
                    Login
                  </Button>
                </Link>
                <Link to="/register" onClick={closeMobileMenu}>
                  <Button className="w-full bg-gradient-to-r from-[#FA4F09] to-[#FF6B35] hover:from-[#E44608] hover:to-[#E55A2B] text-white font-medium">
                    Register
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="pt-4 border-t border-gray-200 space-y-3">
                {user && user.role === "Student" && (
                  <Link to="/Profile" onClick={closeMobileMenu}>
                    <Button variant="ghost" className="w-full justify-start gap-3 text-gray-700 hover:text-[#6B3AC2] hover:bg-gray-50">
                      <User2 size={20} />
                      Profile
                    </Button>
                  </Link>
                )}
                <Button 
                  onClick={logoutHandler} 
                  variant="ghost" 
                  className="w-full justify-start gap-3 text-gray-700 hover:text-red-600 hover:bg-red-50"
                >
                  <LogOut size={20} />
                  Logout
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;