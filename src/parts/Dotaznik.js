function Dotaznik ({onSubmit}) {

    let handleSubmit = (u) => {
        u.preventDefault();
        let name = u.target.elements.name.value;




        let amount = u.target.elements.amount.value;
        onSubmit({name, amount})
    };

    return (
        <form className="form d-flex justify-content-around border border-danger py-4" onSubmit={handleSubmit}>
            <input name="name" type="text" className="form-control w-100 mx-4" placeholder="Name of the expense" required/>
            <input name="amount" type="number" className="form-control w-100 mx-4" placeholder="How much?" min={1} required/>
            <input type="submit" value="add" className="btn btn-primary mx-4"/>
        </form>
    )
}

export default Dotaznik;