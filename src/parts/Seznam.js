import Vydaj from "./Vydaj"

const nula = 0

function Seznam ({list, Delete}) {
    if (list.length !== nula) {
        return (
            <div className="rounded-3 p-5">
                 {list.map((expense) => (
                    <Vydaj key={expense.id} Name={expense.name} Amount={expense.amount} Delete={Delete} Id={expense.id}/>
                ))}
            </div>
        )








    }else {
        return (<h4 className="my-5 text-danger">Nic tu není :(</h4>)
    }
}

export default Seznam;