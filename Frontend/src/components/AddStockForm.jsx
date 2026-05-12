import { useState } from "react"

function AddStockForm({ onAdd }) {

const [medicine,setMedicine] = useState("")
const [batch,setBatch] = useState("")
const [expiry,setExpiry] = useState("")
const [qty,setQty] = useState("")
const [location,setLocation] = useState("")

const handleSubmit = (e) => {

e.preventDefault()

onAdd([
medicine,
batch,
expiry,
qty,
location
])

setMedicine("")
setBatch("")
setExpiry("")
setQty("")
setLocation("")

}

return(

<form onSubmit={handleSubmit}>

<h2 className="text-xl font-bold mb-4">
Add Stock
</h2>

<input
placeholder="Medicine Name"
className="border p-2 w-full mb-3"
value={medicine}
onChange={(e)=>setMedicine(e.target.value)}
/>

<input
placeholder="Batch Number"
className="border p-2 w-full mb-3"
value={batch}
onChange={(e)=>setBatch(e.target.value)}
/>

<input
type="date"
className="border p-2 w-full mb-3"
value={expiry}
onChange={(e)=>setExpiry(e.target.value)}
/>

<input
placeholder="Quantity"
className="border p-2 w-full mb-3"
value={qty}
onChange={(e)=>setQty(e.target.value)}
/>

<input
placeholder="Location"
className="border p-2 w-full mb-3"
value={location}
onChange={(e)=>setLocation(e.target.value)}
/>

<button className="bg-green-700 text-white px-4 py-2 rounded w-full">
Save Stock
</button>

</form>

)

}

export default AddStockForm