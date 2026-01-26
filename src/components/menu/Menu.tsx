import Link from "next/link";

export const Menu = () => {
    return (
        <nav className="menu-container">
            <ul className="menu-list">
                <li>
                    <Link href={'/see'} className="menu-link">
                        See all cars
                    </Link>
                </li>
                <li>
                    <Link href={'/add'} className="menu-button">
                        Add a car
                    </Link>
                </li>
            </ul>
        </nav>
    );
};
