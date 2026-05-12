import { useState } from "react"
import Sidebar from "../components/Sidebar"
import Header from "../components/Header"
import Table from "../components/Table"
import Modal from "../components/Modal"
import AddStockForm from "../components/AddStockForm"

function Inventory(){

const columns = [
"Medicine",
"Batch No",
"Expiry Date",
"Quantity",
"Location"
]

const [data,setData] = useState([

["Paracetamol","BATCH101","12-2026","200","Hospital Store"],
["Amoxicillin","BATCH202","06-2025","150","Pharmacy"],
["Ibuprofen","BATCH303","03-2027","300","Main Store"]

])

const [open,setOpen] = useState(false)

const addStock = (stock)=>{

setData([...data,stock])
setOpen(false)

}

return(

<div className="flex">

<Sidebar/>

<div className="flex-1 bg-gray-100 min-h-screen">

<Header/>

<div className="p-6">

<h2 className="text-2xl font-bold mb-6">
Inventory Stock
</h2>

<div className="flex justify-end mb-4">

<button
className=" bg-[#E89B6E] text-white px-4 py-2 rounded "
onClick={()=>setOpen(true)}
>
Add Stock
</button>

</div>

<Table columns={columns} data={data} />

{/* Modal */}

<Modal isOpen={open} onClose={()=>setOpen(false)}>

<AddStockForm onAdd={addStock} />

</Modal>

</div>

</div>

</div>

)

}

export default Inventory