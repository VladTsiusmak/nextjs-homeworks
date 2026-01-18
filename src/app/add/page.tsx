import Form from "next/form";
import {addCar} from "@/services/server-action/serverActions";

const FormPage = () => {
    return (
        <div>
            <Form action={addCar}>
                <input type="text" name={'brand'} placeholder={'brand'}/>
                <input type="text" name={'price'} placeholder={'price'}/>
                <input type="text" name={'year'} placeholder={'year'}/>
                <button>Add a car</button>
            </Form>
        </div>
    )
}

export default FormPage;
