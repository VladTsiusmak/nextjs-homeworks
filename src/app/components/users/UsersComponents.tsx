import Link from "next/link";
import {getAllUsers} from "@/app/services/api.service";


export const UsersComponents = async () => {
    const users = await getAllUsers();


    return (
        <div>
            {
                users.map((user) => <div key={user.id}>

                    <Link href={{pathname:'/users/' + user.id.toString(), query:{data: JSON.stringify(user)}   }}></Link>{user.id} {user.name}</div>)
            }

        </div>
    );
};
