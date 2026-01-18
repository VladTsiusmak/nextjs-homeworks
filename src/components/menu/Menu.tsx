import Link from "next/link";

export const Menu = () => {
    return (
        <nav>
            <ul>
                <li>
                    <Link href={'/see'}>
                        See all cars
                    </Link>
                </li>
                <li>
                    <Link href={'/add'}>
                        Add a car
                    </Link>
                </li>
            </ul>
        </nav>
    );
};
