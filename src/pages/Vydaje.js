import Seznam from "../parts/Seznam"
import Celek from "../parts/Celek"
import Dotaznik from "../parts/Dotaznik"
import {useState} from "react";

function Vydaje () {
    let [vydaj, nastavVydaj] = useState(
        [
        ]   
    )

    const odstranitVydaj = (id) => {

        nastavVydaj(vydaj.filter((expense) => expense.id !== id));
    }

    const addVydaj = (novyVydaj) => {
        let novyId = Math.max(...vydaj.map(expense => expense.id)) + 1;
        if(novyId === -Infinity){
            novyVydaj.id = 1;
        }else{
            novyVydaj.id = novyId;
        }
        nastavVydaj([...vydaj, novyVydaj]);
    }

    return (
        <div className="d-flex flex-column align-items-center text-primary">
            <h1 className="my-1" >vydaj</h1>
            <Dotaznik onSubmit={addVydaj} />
            <Seznam Delete={odstranitVydaj} list={vydaj}/>
            <Celek list={vydaj} />
        </div>
    )
}

export default Vydaje;