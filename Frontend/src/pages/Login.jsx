// import { useNavigate } from "react-router-dom";
// import { useState } from "react";
// import { jwtDecode } from "jwt-decode"; // ✅ ADD THIS

// function Login() {
//   const navigate = useNavigate();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleLogin = async () => {
//     if (!email || !password) {
//       alert("Please fill all fields");
//       return;
//     }

//     try {
//       const res = await fetch("http://localhost:5000/api/hospital-team/login", {
//       const res = await fetch("http://localhost:5000/api/auth/login", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           email,
//           password,
//         }),
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         alert(data.message || "Login failed");
//         return;
//       }

//       // ✅ SAVE TOKEN
//       localStorage.setItem("token", data.token);

//       // Decode role and normalize so both uppercase/lowercase role names work.
//       const decoded = jwtDecode(data.token);
//       const role = String(decoded?.role || "").toLowerCase();

//       const roleRoutes = {
//         central_admin: "/dashboard",
//         district_admin: "/district-dashboard",
//         hospital_admin: "/hospital-dashboard",
//         pharmacist: "/pharma-dashboard",
//         medical_superintendent: "/ms-dashboard",
//         store_manager: "/store-dashboard",
//         auditor: "/audit-dashboard",
//         state_admin: "/state-dashboard",
//         state_inventory_officer: "/state/inventory",
//         state_approver: "/state/transfer",
//       };

//       navigate(roleRoutes[role] || "/dashboard");

//       // ✅ SUCCESS
//       alert("Login Successful ✅");
//     } catch (err) {
//       console.log(err);
//       alert("Server Error ❌");
//     }
//   };

//   return (
//     <div className="h-screen flex">
//       {/* LEFT SIDE */}

//       <div className="hidden lg:flex flex-1 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white flex-col justify-center items-center p-12 relative overflow-hidden">
//         <img src="/Logomedi.png" className="w-48 h-48 object-contain mb-8" />

//         <h1 className="text-5xl font-bold mb-4 text-center">
//           Hospital Medicine
//         </h1>

//         <h2 className="text-3xl text-green-400 mb-6 text-center">
//           Inventory Management System
//         </h2>

//         <p className="text-gray-300 text-center max-w-md leading-relaxed text-lg">
//           Manage medicine stock, track inventory, monitor transfers and control
//           hospital supply easily with a centralized system.
//         </p>
//       </div>

//       {/* RIGHT SIDE */}

//       <div className="flex-1 flex justify-center items-center bg-gradient-to-br from-gray-50 to-gray-100 p-6">
//         <div className="w-full max-w-md">
//           <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-10">
//             <h2 className="text-3xl font-bold text-center mb-8">
//               Welcome Back
//             </h2>

//             {/* EMAIL */}

//             <input
//               type="email"
//               placeholder="Email Address"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               className="w-full p-3 border border-gray-300 rounded-xl mb-4"
//             />

//             {/* PASSWORD */}

//             <input
//               type="password"
//               placeholder="Password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               className="w-full p-3 border border-gray-300 rounded-xl mb-4"
//             />

//             <button
//               onClick={handleLogin}
//               className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl text-lg font-semibold"
//             >
//               Sign In
//             </button>

//             {/* REGISTER LINK */}

//             <p className="text-center mt-6 text-sm text-gray-600">
//               Don't have an account?
//               <span
//                 onClick={() => navigate("/register")}
//                 className="text-green-600 ml-1 cursor-pointer font-semibold"
//               >
//                 Register
//               </span>
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Login;


import { useNavigate } from "react-router-dom"
import { useState } from "react"

function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please fill all fields")
      return
    }

    setLoading(true)

    try {
      // ✅ API 1: Main auth login
      let data = null
      let success = false

      const res1 = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      })

      if (res1.ok) {
        data = await res1.json()
        success = true
      } else {
        // ✅ API 2: Hospital team login (fallback)
        const res2 = await fetch("http://localhost:5000/api/hospital-team/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password })
        })

        if (res2.ok) {
          data = await res2.json()
          success = true
        } else {
          const errData = await res2.json()
          alert(errData.message || "Login failed")
          setLoading(false)
          return
        }
      }

      if (!success || !data?.token) {
        alert("Login failed")
        setLoading(false)
        return
      }

      // ✅ Save token
      localStorage.setItem("token", data.token)

      // ✅ Get role — from user object ya token decode
      let role = data.user?.role

      // Agar user object nahi mila to token decode karo
      if (!role) {
        try {
          const base64Payload = data.token.split(".")[1]
          const decoded = JSON.parse(atob(base64Payload))
          role = decoded.role
        } catch (e) {
          console.error("Token decode failed", e)
        }
      }

      // ✅ Save user to localStorage (agar available ho)
      if (data.user) {
        localStorage.setItem("user", JSON.stringify(data.user))
      }

      console.log("Login Successful, Role:", role)

      // ✅ Role-based redirect
      const normalizedRole = role?.toLowerCase().trim()

      if (normalizedRole === "hospital_admin") {
        navigate("/dashboard")
      } else if (normalizedRole === "district_admin") {
        navigate("/district")
      } else if (normalizedRole === "state_admin") {
        navigate("/state")
      } else if (normalizedRole === "medical_superintendent") {
        navigate("/ms-dashboard")
      } else if (normalizedRole === "store_manager") {
        navigate("/store-dashboard")
      } else if (normalizedRole === "pharmacist") {
        navigate("/pharma-dashboard")
      } else if (normalizedRole === "auditor") {
        navigate("/audit-dashboard")
      } else {
        navigate("/dashboard") // fallback
      }
  

    } catch (err) {
      console.error(err)
      alert("Server Error ❌")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="h-screen flex">

      {/* LEFT SIDE */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white flex-col justify-center items-center p-12 relative overflow-hidden">
        <img
          src="/Medi2.png"
          className="w-48 h-48 object-contain mb-8"
        />
        <h1 className="text-5xl font-bold mb-4 text-center">
          Hospital Medicine
        </h1>
        <h2 className="text-3xl text-green-400 mb-6 text-center">
          Inventory Management System
        </h2>
        <p className="text-gray-300 text-center max-w-md leading-relaxed text-lg">
          Manage medicine stock, track inventory, monitor transfers and control hospital supply easily with a centralized system.
        </p>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex-1 flex justify-center items-center bg-gradient-to-br from-gray-50 to-gray-100 p-6">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-10">

            <h2 className="text-3xl font-bold text-center mb-8">
              Welcome Back
            </h2>

            {/* EMAIL */}
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-xl mb-4"
            />

            {/* PASSWORD */}
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              className="w-full p-3 border border-gray-300 rounded-xl mb-4"
            />

            <p
              onClick={() => navigate("/forgot-password")}
              className="text-right text-sm text-blue-600 cursor-pointer mb-4"
            >
              Forgot Password?
            </p>

            <button
              type="button"
              onClick={handleLogin}
              disabled={loading}
              className="w-full bg-green-600 hover:bg-green-700 disabled:opacity-60 text-white py-3 rounded-xl text-lg font-semibold transition"
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>

            {/* REGISTER LINK */}
            <p className="text-center mt-6 text-sm text-gray-600">
              Don't have an account?
              <span
                onClick={() => navigate("/register")}
                className="text-green-600 ml-1 cursor-pointer font-semibold"
              >
                Register
              </span>
            </p>

          </div>
        </div>
      </div>

    </div>
  )
}

export default Login















// import { useNavigate } from "react-router-dom"
// import { useState } from "react"

// function Login() {

//   const navigate = useNavigate()

//   const [email, setEmail] = useState("")
//   const [password, setPassword] = useState("")


//   const handleLogin = async () => {

//     if (!email || !password) {
//       alert("Please fill all fields")
//       return
//     }

//     try {

//       const res = await fetch("http://localhost:5000/api/auth/login", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json"
//         },
//         body: JSON.stringify({
//           email,
//           password,

//         })
//       })

//       const data = await res.json()

//       if (!res.ok) {
//         alert(data.message || "Login failed")
//         console.log("USER DATA:", data.user)
//         return
//       }

//       // ✅ SAVE TOKEN + USER
//       localStorage.setItem("token", data.token)
//       localStorage.setItem("user", JSON.stringify(data.user))

//       // ✅ SUCCESS
//       console.log("Login Successful")



//       const role = data.user?.role?.toLowerCase().trim();
// navigate("/dashboard")
//       // if (role === "hospital_admin") {
//       //   navigate("/dashboard");
//       // } else if (role === "district_admin") {
//       //   navigate("/district");
//       // }
//       // if (role ===  "hospital_admin" ) {

//       // } else if (role === "district_admin" ) {
//       //   navigate("/district");
//       // }
//       // window.location.reload();

//     } catch (err) {
//       console.log(err)
//       alert("Server Error ❌")
//     }

//   }

//   return (

//     <div className="h-screen flex">

//       {/* LEFT SIDE */}

//       <div className="hidden lg:flex flex-1 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white flex-col justify-center items-center p-12 relative overflow-hidden">

//         <img
//           src="/Medi2.png"
//           className="w-48 h-48 object-contain mb-8"
//         />

//         <h1 className="text-5xl font-bold mb-4 text-center">
//           Hospital Medicine
//         </h1>

//         <h2 className="text-3xl text-green-400 mb-6 text-center">
//           Inventory Management System
//         </h2>

//         <p className="text-gray-300 text-center max-w-md leading-relaxed text-lg">
//           Manage medicine stock, track inventory, monitor transfers and control hospital supply easily with a centralized system.
//         </p>

//       </div>


//       {/* RIGHT SIDE */}

//       <div className="flex-1 flex justify-center items-center bg-gradient-to-br from-gray-50 to-gray-100 p-6">

//         <div className="w-full max-w-md">

//           <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-10">

//             <h2 className="text-3xl font-bold text-center mb-8">
//               Welcome Back
//             </h2>


//             {/* EMAIL */}

//             <input
//               type="email"
//               placeholder="Email Address"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               className="w-full p-3 border border-gray-300 rounded-xl mb-4"
//             />


//             {/* PASSWORD */}

//             <input
//               type="password"
//               placeholder="Password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               className="w-full p-3 border border-gray-300 rounded-xl mb-4"
//             />


//             <p
//               onClick={() => navigate("/forgot-password")}
//               className="text-right text-sm text-blue-600 cursor-pointer mb-4"
//             >
//               Forgot Password?
//             </p>




//             <button
//               type="button"   // ✅ VERY IMPORTANT
//               onClick={handleLogin}
//               className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl text-lg font-semibold"
//             >
//               Sign In
//             </button>


//             {/* REGISTER LINK */}

//             <p className="text-center mt-6 text-sm text-gray-600">

//               Don't have an account?

//               <span
//                 onClick={() => navigate("/register")}
//                 className="text-green-600 ml-1 cursor-pointer font-semibold"
//               >
//                 Register
//               </span>

//             </p>


//           </div>

//         </div>

//       </div>

//     </div>

//   )

// }

// export default Login