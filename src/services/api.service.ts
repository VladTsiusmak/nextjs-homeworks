import {ICar} from "@/models/ICar";

export const getAllCars = async ():Promise<ICar[]> => {
    const response = await fetch('http://owu.linkpc.net/carsAPI/v1/cars')
    return response.json();
}
