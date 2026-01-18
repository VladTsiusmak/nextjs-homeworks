import {FC} from "react";
import {ICar} from "@/models/ICar";

type CarType = {
    car:ICar
}
export const CarComponent:FC<CarType> = ({car}) => {
    return (
        <div>
            <h3>{car.id} {car.brand}</h3>
            <p>Price: {car.price}</p>
            <p>Year: {car.year}</p>
            <hr/>
        </div>
    );
};
