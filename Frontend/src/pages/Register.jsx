import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Register(){

const navigate = useNavigate()

const [form,setForm] = useState({
  firstName:"",
  lastName:"",
  email:"",
  phoneNumber:"",
  password:"",
  role:"",
  hospitalId:""
})

const handleChange = (e)=>{
  setForm({...form,[e.target.name]:e.target.value})
}

const handleRegister = async ()=>{

  if(!form.firstName || !form.lastName || !form.email || !form.phoneNumber || !form.password || !form.role || !form.hospitalId){
    alert("Please fill required fields")
    return
  }

  try {

    const token = localStorage.getItem("token") // 🔥 needed for auth

    const res = await fetch("http://localhost:5000/api/hospital-team", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}` // 🔥 important
      },
      body: JSON.stringify({
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        phoneNumber: form.phoneNumber,
        password: form.password,
        role: form.role
      })
    })

    const data = await res.json()

    console.log("RESPONSE:", data)

    if(!res.ok){
      alert(data.message || "Registration failed ❌")
      return
    }

    alert("User Registered Successfully ✅")

    navigate("/")

  } catch (err) {
    console.log("ERROR:", err)
    alert("Server error ❌")
  }

}

return(

<div className="h-screen flex justify-center items-center bg-gray-100">

<div className="bg-white p-10 rounded-xl shadow-xl w-[420px]">

<h2 className="text-3xl font-bold text-center mb-6">
Register User
</h2>

{/* FIRST NAME */}
<input
name="firstName"
placeholder="First Name"
onChange={handleChange}
className="border p-3 w-full mb-4 rounded"
/>

{/* LAST NAME */}
<input
name="lastName"
placeholder="Last Name"
onChange={handleChange}
className="border p-3 w-full mb-4 rounded"
/>

<input
name="email"
placeholder="Email"
onChange={handleChange}
className="border p-3 w-full mb-4 rounded"
/>

{/* PHONE */}
<input
name="phoneNumber"
placeholder="Phone Number"
onChange={handleChange}
className="border p-3 w-full mb-4 rounded"
/>

<input
type="password"
name="password"
placeholder="Password"
onChange={handleChange}
className="border p-3 w-full mb-4 rounded"
/>

{/* ROLE */}

<select
name="role"
onChange={handleChange}
className="border p-3 w-full mb-4 rounded"
>
<option value="">Select Role</option>
<option value="MEDICAL_SUPERINTENDENT">Medical Superintendent</option>
<option value="STORE_MANAGER">Store Manager</option>
<option value="PHARMACIST">Pharmacist</option>
<option value="AUDITOR">Auditor</option>
</select>

{/* HOSPITAL ID */}

<input
name="hospitalId"
placeholder="Hospital ID"
onChange={handleChange}
className="border p-3 w-full mb-4 rounded"
/>

<button
onClick={handleRegister}
className="bg-green-700 text-white p-3 w-full rounded-lg"
>
Register
</button>

<p className="text-center mt-4 text-sm">

Already have account?

<span
onClick={()=>navigate("/")}
className="text-green-600 cursor-pointer ml-1"
>
Login
</span>

</p>

</div>

</div>

)

}

export default Register;