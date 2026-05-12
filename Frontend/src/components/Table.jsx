function Table({ columns, data }) {

return (

<div className="bg-white shadow rounded-lg overflow-hidden">

<table className="w-full">

<thead className="bg-gray-200">

<tr>

{columns.map((col, index) => (
<th key={index} className="p-3 text-left">
{col}
</th>
))}

</tr>

</thead>

<tbody>

{data.map((row, i) => (

<tr key={i} className="border-t">

{row.map((cell, j) => (
<td key={j} className="p-3">
{cell}
</td>
))}

</tr>

))}

</tbody>

</table>

</div>

)

}

export default Table