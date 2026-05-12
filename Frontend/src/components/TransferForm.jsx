import { useState } from "react"

function TransferForm({onAdd}){

const [medicine,setMedicine] = useState("")
const [batch,setBatch] = useState("")
const [qty,setQty] = useState("")
const [from,setFrom] = useState("")
const [to,setTo] = useState("")

const handleSubmit = (e)=>{

e.preventDefault()

onAdd([
medicine,
batch,
qty,
from,
to,
"Pending"
])

setMedicine("")
setBatch("")
setQty("")
setFrom("")
setTo("")

}

return(

<form onSubmit={handleSubmit}>

<h2 className="text-xl font-bold mb-4">
New Transfer
</h2>

<input
placeholder="Medicine"
className="border p-2 w-full mb-3"
value={medicine}
onChange={(e)=>setMedicine(e.target.value)}
/>

<input
placeholder="Batch"
className="border p-2 w-full mb-3"
value={batch}
onChange={(e)=>setBatch(e.target.value)}
/>

<input
placeholder="Quantity"
className="border p-2 w-full mb-3"
value={qty}
onChange={(e)=>setQty(e.target.value)}
/>

<input
placeholder="From Hospital"
className="border p-2 w-full mb-3"
value={from}
onChange={(e)=>setFrom(e.target.value)}
/>

<input
placeholder="To Hospital"
className="border p-2 w-full mb-3"
value={to}
onChange={(e)=>setTo(e.target.value)}
/>

<button className="bg-blue-700 text-white px-4 py-2 rounded w-full">
Create Transfer
</button>

</form>

)

}

export default TransferForm