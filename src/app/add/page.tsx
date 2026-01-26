'use client'

import { useForm } from "react-hook-form";
import { ICarCreate } from "@/models/ICar";
import { joiResolver } from "@hookform/resolvers/joi";
import { carValidators } from "@/lib/validations/car.validator";
import { addCar } from "@/services/api.service";
import { useRouter } from "next/navigation";

const FormPage = () => {
    const {
        handleSubmit,
        register,
        reset,
        formState: { errors, isValid },
    } = useForm<ICarCreate>({
        mode: "all",
        resolver: joiResolver(carValidators),
    });

    const router = useRouter();

    const createCar = async (data: ICarCreate) => {
        try {
            await addCar(data);
            reset();
            router.push("/see");
        } catch (error) {
            console.error("Помилка при створенні авто:", error);
        }
    };

    return (
        <div className="form-container">
            <h2>Add car</h2>
            <form onSubmit={handleSubmit(createCar)}>
                <label>
                    Brand
                    <input type="text" {...register("brand")} />
                    <div className="error-text">{errors.brand?.message}</div>
                </label>
                <label>
                    Year
                    <input type="number" {...register("year")} />
                    <div className="error-text">{errors.year?.message}</div>
                </label>
                <label>
                    Price
                    <input type="number" {...register("price")} />
                    <div className="error-text">{errors.price?.message}</div>
                </label>
                <button type="submit" disabled={!isValid}>ADD</button>
            </form>
        </div>
    );
};

export default FormPage;
