import {CarComponent} from "@/components/car/CarComponent";
import {getAllCars} from "@/services/api.service";

export const CarsComponent = async () => {
    const cars = await getAllCars();
    return (
        <div>
            {
                cars.map((car) => <CarComponent car={car} key={car.id}/>)
            }
        </div>
    )
}

export default CarsComponent;
