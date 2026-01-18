function Celek ({list}) {
    let pocet = 0;
    list.map((vydaj) => (
        pocet += Number(vydaj.amount)
    ))
    if(list.length !== 0){
        return (
            <div className="border border-danger p-5 mb-4 mt-4 shadow-sm row">
                <p>Celek je: <b>{pocet}</b> korun</p>
            </div>
        )
    }
}

export default Celek;