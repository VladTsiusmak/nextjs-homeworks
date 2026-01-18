import {Metadata} from "next";

export const metadata: Metadata = {
    title:"Layout metadata"
}

type Props = {children:React.ReactNode};
const CarsLayout = ({children}:Props) => {
    return (
        <div>
            <h1>Cars</h1>
            {children}
        </div>
    )
}

export default CarsLayout;
