import {Metadata} from "next";

export const metadata: Metadata = {
    title: "CommentsLayout"
}
type Props = { children: React.ReactNode };
const CommentsLayout=({children}: Props) => {
    return (
        <>
            {children}
        </>
    );
};

export default CommentsLayout;

