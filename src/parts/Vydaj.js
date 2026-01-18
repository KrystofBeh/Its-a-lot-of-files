function Vydaj ({Name, Amount, Delete, Id}) {
    return (
        <div className="border border-danger rounded-3 p-5 mb-5 mt-5 shadow-sm row" style={{ width: "201%" }}>
            <div className="col-9">
                <h3>{Name}</h3>
                <p>{Amount} kroun</p>
            </div>





            <div className="col-3">
               <button className="btn btn-danger btn-lg" onClick={() => Delete(Id)} >delet</button>
            </div>




        </div>
    )
}

export default Vydaj;