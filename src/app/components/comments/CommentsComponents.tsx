import Link from "next/link";
import {getAllComments} from "@/app/services/api.service";


export const CommentsComponents = async () => {
    const comments = await getAllComments();


    return (
        <div>
            {
                comments.map((comment) => <div key={comment.id}>

                    <Link href={{pathname:'/comments/' + comment.id.toString(), query:{data: JSON.stringify(comment)}   }}></Link>{comment.id} {comment.name}</div>)
            }

        </div>
    );
};
