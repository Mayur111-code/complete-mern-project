// import React, { useEffect, useState } from "react";
// import Navbar from "../components_lite/Navbar";
// import { Label } from "../ui/label";
// import { Input } from "../ui/input";
// import { RadioGroup } from "../ui/radio-group";
// import { Link, useNavigate } from "react-router-dom";
// import axios from "axios";
// import { USER_API_ENDPOINT } from "@/utils/data";
// import { toast } from "sonner";
// import { useDispatch, useSelector } from "react-redux";
// import { setLoading } from "@/redux/authSlice";

// const Register = () => {
//   const [input, setInput] = useState({
//     fullname: "",
//     email: "",
//     password: "",
//     role: "",
//     phoneNumber: "",
//     pancard: "",
//     adharcard: "",
//     file: "",
//   });

//   const navigate = useNavigate();

//   const dispatch = useDispatch();

//   const { loading } = useSelector((store) => store.auth);
//   const changeEventHandler = (e) => {
//     setInput({ ...input, [e.target.name]: e.target.value });
//   };
//   const ChangeFilehandler = (e) => {
//     setInput({ ...input, file: e.target.files?.[0] });
//   };

//   const submitHandler = async (e) => {
//     e.preventDefault();
//     const formData = new FormData();
//     formData.append("fullname", input.fullname);
//     formData.append("email", input.email);
//     formData.append("password", input.password);
//     formData.append("pancard", input.pancard);
//     formData.append("adharcard", input.adharcard);
//     formData.append("role", input.role);
//     formData.append("phoneNumber", input.phoneNumber);
//     if (input.file) {
//       formData.append("file", input.file);
//     }
//     try {
//       dispatch(setLoading(true));
//       const res = await axios.post(`${USER_API_ENDPOINT}/register`, formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//         withCredentials: true,
//       });
//       if (res.data.success) {
//         navigate("/login");
//         toast.success(res.data.message);
//       }
//     } catch (error) {
//       console.log(error);
//       const errorMessage = error.response
//         ? error.response.data.message
//         : "An unexpected error occurred.";
//       toast.error(errorMessage);
//     } finally {
//       dispatch(setLoading(false));
//     }
//   };

//   const { user } = useSelector((store) => store.auth);
//   useEffect(() => {
//     if (user) {
//       navigate("/");
//     }
//   }, []);
//   return (
//     <div>
//       <Navbar></Navbar>
//       <div className="flex items-center justify-center max-w-7xl mx-auto">
//         <form
//           onSubmit={submitHandler}
//           className="w-1/2 border border-gray-500 rounded-md p-4 my-10"
//         >
//           <h1 className="font-bold text-xl mb-5 text-center text-blue-600">
//             Register
//           </h1>
//           <div className="my-2">
//             <Label>Fullname</Label>
//             <Input
//               type="text"
//               value={input.fullname}
//               name="fullname"
//               onChange={changeEventHandler}
//               placeholder="John Doe"
//             ></Input>
//           </div>
//           <div className="my-2">
//             <Label>Email</Label>
//             <Input
//               type="email"
//               value={input.email}
//               name="email"
//               onChange={changeEventHandler}
//               placeholder="johndoe@gmail.com"
//             ></Input>
//           </div>
//           <div className="my-2">
//             <Label>Password</Label>
//             <Input
//               type="password"
//               value={input.password}
//               name="password"
//               onChange={changeEventHandler}
//               placeholder="********"
//             ></Input>
//           </div>
//           <div>
//             <Label>PAN Card Number</Label>
//             <Input
//               type="text"
//               value={input.pancard}
//               name="pancard"
//               onChange={changeEventHandler}
//               placeholder="ABCDEF1234G"
//             ></Input>
//           </div>
//           <div>
//             <Label>Adhar Card Number</Label>
//             <Input
//               type="text"
//               value={input.adharcard}
//               name="adharcard"
//               onChange={changeEventHandler}
//               placeholder="123456789012"
//             ></Input>
//           </div>
//           <div className="my-2">
//             <Label>Phone Number</Label>
//             <Input
//               type="tel"
//               value={input.phoneNumber}
//               name="phoneNumber"
//               onChange={changeEventHandler}
//               placeholder="+1234567890"
//             ></Input>
//           </div>
//           <div className="flex items-center justify-between">
//             <RadioGroup className="flex items-center gap-4 my-5 ">
//               <div className="flex items-center space-x-2">
//                 <Input
//                   type="radio"
//                   name="role"
//                   value="Student"
//                   checked={input.role === "Student"}
//                   onChange={changeEventHandler}
//                   className="cursor-pointer"
//                 />
//                 <Label htmlFor="r1">Student</Label>
//               </div>
//               <div className="flex items-center space-x-2">
//                 <Input
//                   type="radio"
//                   name="role"
//                   value="Recruiter"
//                   checked={input.role === "Recruiter"}
//                   onChange={changeEventHandler}
//                   className="cursor-pointer"
//                 />
//                 <Label htmlFor="r2">Recruiter</Label>
//               </div>
//             </RadioGroup>
//           </div>
//           <div className="flex items-center gap-2">
//             <Label>Profile Photo</Label>
//             <Input
//               type="file"
//               accept="image/*"
//               onChange={ChangeFilehandler}
//               className="cursor-pointer"
//             />
//           </div>
//           {loading ? (
//             <div className="flex items-center justify-center my-10">
//               <div className="spinner-border text-blue-600" role="status">
//                 <span className="sr-only">Loading...</span>
//               </div>
//             </div>
//           ) : (
//             <button
//               type="submit"
//               className="block w-full py-3 my-3 text-white bg-primary hover:bg-primary/90 rounded-md"
//             >
//               Register
//             </button>
//           )}

//           <p className="text-gray-500 text-md my-2">
//             Already have an account?{" "}
//             <Link to="/login" className="text-blue-700 font-semibold">
//               Login
//             </Link>
//           </p>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Register;


import React, { useEffect, useState } from "react";
import Navbar from "../components_lite/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { RadioGroup } from "../ui/radio-group";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { USER_API_ENDPOINT } from "@/utils/data";
import { toast } from "sonner";
import { useDispatch, useSelector } from "react-redux";
import { setLoading } from "@/redux/authSlice";
import { Eye, EyeOff, Upload, User, Mail, Lock, Phone, CreditCard, IdCard } from "lucide-react";

const Register = () => {
  const [input, setInput] = useState({
    fullname: "",
    email: "",
    password: "",
    role: "",
    phoneNumber: "",
    pancard: "",
    adharcard: "",
    file: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [selectedFileName, setSelectedFileName] = useState("");
  const [isMounted, setIsMounted] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, user } = useSelector((store) => store.auth);

  useEffect(() => {
    setIsMounted(true);
    if (user) {
      navigate("/");
    }
  }, [user, navigate]);

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const ChangeFilehandler = (e) => {
    const file = e.target.files?.[0];
    setInput({ ...input, file });
    setSelectedFileName(file ? file.name : "");
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("fullname", input.fullname);
    formData.append("email", input.email);
    formData.append("password", input.password);
    formData.append("pancard", input.pancard);
    formData.append("adharcard", input.adharcard);
    formData.append("role", input.role);
    formData.append("phoneNumber", input.phoneNumber);
    if (input.file) {
      formData.append("file", input.file);
    }
    try {
      dispatch(setLoading(true));
      const res = await axios.post(`${USER_API_ENDPOINT}/register`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });
      if (res.data.success) {
        navigate("/login");
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      const errorMessage = error.response
        ? error.response.data.message
        : "An unexpected error occurred.";
      toast.error(errorMessage);
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Navbar />
      
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-32 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-100 rounded-full mix-blend-multiply filter blur-xl opacity-50 animate-pulse animation-delay-4000"></div>
      </div>

      <div className="relative flex items-center justify-center min-h-[calc(100vh-80px)] px-4 py-8">
        <div className="w-full max-w-2xl transform transition-all duration-300 hover:scale-[1.01]">
          <form
            onSubmit={submitHandler}
            className="bg-white/80 backdrop-blur-lg border border-gray-200/60 rounded-2xl shadow-xl p-6 md:p-8 transition-all duration-300 hover:shadow-2xl"
          >
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="font-bold text-2xl md:text-3xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                Create Account
              </h1>
              <p className="text-gray-600 text-sm md:text-base">
                Join thousands of professionals and students
              </p>
            </div>

            {/* Two Column Layout for Desktop */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Left Column */}
              <div className="space-y-4">
                {/* Full Name */}
                <div>
                  <Label htmlFor="fullname" className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <User size={16} />
                    Full Name
                  </Label>
                  <Input
                    id="fullname"
                    type="text"
                    value={input.fullname}
                    name="fullname"
                    onChange={changeEventHandler}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <Label htmlFor="email" className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <Mail size={16} />
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={input.email}
                    name="email"
                    onChange={changeEventHandler}
                    placeholder="johndoe@gmail.com"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    required
                  />
                </div>

                {/* Password */}
                <div>
                  <Label htmlFor="password" className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <Lock size={16} />
                    Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={input.password}
                      name="password"
                      onChange={changeEventHandler}
                      placeholder="••••••••"
                      className="w-full px-4 py-3 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors duration-200"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                {/* Phone Number */}
                <div>
                  <Label htmlFor="phoneNumber" className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <Phone size={16} />
                    Phone Number
                  </Label>
                  <Input
                    id="phoneNumber"
                    type="tel"
                    value={input.phoneNumber}
                    name="phoneNumber"
                    onChange={changeEventHandler}
                    placeholder="+1234567890"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    required
                  />
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-4">
                {/* PAN Card */}
                <div>
                  <Label htmlFor="pancard" className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <CreditCard size={16} />
                    PAN Card Number
                  </Label>
                  <Input
                    id="pancard"
                    type="text"
                    value={input.pancard}
                    name="pancard"
                    onChange={changeEventHandler}
                    placeholder="ABCDE1234F"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    required
                  />
                </div>

                {/* Aadhar Card */}
                <div>
                  <Label htmlFor="adharcard" className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <IdCard size={16} />
                    Aadhar Card Number
                  </Label>
                  <Input
                    id="adharcard"
                    type="text"
                    value={input.adharcard}
                    name="adharcard"
                    onChange={changeEventHandler}
                    placeholder="1234 5678 9012"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                    required
                  />
                </div>

                {/* Role Selection */}
                <div>
                  <Label className="text-sm font-medium text-gray-700 mb-3 block">
                    I am a
                  </Label>
                  <RadioGroup className="grid grid-cols-2 gap-3">
                    <div className="relative">
                      <Input
                        type="radio"
                        name="role"
                        value="Student"
                        checked={input.role === "Student"}
                        onChange={changeEventHandler}
                        className="sr-only peer"
                        id="student-role"
                        required
                      />
                      <Label 
                        htmlFor="student-role"
                        className="flex flex-col items-center justify-center w-full p-4 border-2 border-gray-200 rounded-xl cursor-pointer transition-all duration-200 peer-checked:border-blue-500 peer-checked:bg-blue-50 peer-checked:text-blue-700 hover:border-gray-300 hover:bg-gray-50 text-center"
                      >
                        <span className="font-medium">Student</span>
                        <span className="text-xs text-gray-500 mt-1">Looking for jobs</span>
                      </Label>
                    </div>
                    <div className="relative">
                      <Input
                        type="radio"
                        name="role"
                        value="Recruiter"
                        checked={input.role === "Recruiter"}
                        onChange={changeEventHandler}
                        className="sr-only peer"
                        id="recruiter-role"
                        required
                      />
                      <Label 
                        htmlFor="recruiter-role"
                        className="flex flex-col items-center justify-center w-full p-4 border-2 border-gray-200 rounded-xl cursor-pointer transition-all duration-200 peer-checked:border-blue-500 peer-checked:bg-blue-50 peer-checked:text-blue-700 hover:border-gray-300 hover:bg-gray-50 text-center"
                      >
                        <span className="font-medium">Recruiter</span>
                        <span className="text-xs text-gray-500 mt-1">Hiring talent</span>
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                {/* File Upload */}
                <div>
                  <Label htmlFor="file" className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <Upload size={16} />
                    Profile Photo
                  </Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 transition-all duration-200 hover:border-blue-400 hover:bg-blue-50/50">
                    <Input
                      id="file"
                      type="file"
                      accept="image/*"
                      onChange={ChangeFilehandler}
                      className="hidden"
                    />
                    <label htmlFor="file" className="cursor-pointer block text-center">
                      <div className="flex flex-col items-center justify-center gap-2">
                        <Upload size={24} className="text-gray-400" />
                        <span className="text-sm text-gray-600">
                          {selectedFileName || "Click to upload profile photo"}
                        </span>
                        {selectedFileName && (
                          <span className="text-xs text-green-600 font-medium">
                            ✓ File selected
                          </span>
                        )}
                      </div>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Submit Button */}
            {loading ? (
              <div className="flex items-center justify-center py-4 mt-6">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                <span className="ml-3 text-gray-600">Creating account...</span>
              </div>
            ) : (
              <button
                type="submit"
                disabled={!input.fullname || !input.email || !input.password || !input.role || !input.phoneNumber || !input.pancard || !input.adharcard}
                className="w-full py-4 px-6 mt-6 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-xl shadow-lg transition-all duration-200 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                Create Account
              </button>
            )}

            {/* Login Link */}
            <div className="text-center mt-6 pt-6 border-t border-gray-200">
              <p className="text-gray-600">
                Already have an account?{" "}
                <Link 
                  to="/login" 
                  className="font-semibold text-blue-600 hover:text-blue-700 transition-colors duration-200 underline-offset-2 hover:underline"
                >
                  Sign in here
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;