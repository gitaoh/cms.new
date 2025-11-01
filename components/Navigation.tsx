import Image from "next/image";
import Link from "next/link";

export default function Navigation() {
    const routes = [
        {route: '/', label: 'Home'},
        {route: '/pricing', label: 'Pricing'},
        {route: '/projects', label: 'Projects'},
        {route: '/blog', label: 'Blog'},
        {route: '/contact', label: 'Contact'},
        {route: '/about', label: 'About'},
    ]
    return (
        <header className={"w-full flex items-center justify-start h-16"}>
            <div className={"w- flex items-center justify-start"}>
                <Image src={'/logo.svg'} alt={"CMS.new Logo"} width={140} height={40}/>
            </div>
            <div className={"w-full flex space-x-3 items-center justify-center h-full"}>
                {routes.map(({route, label}) => (
                    <RouteLink key={route} route={route} label={label}/>
                ))}
            </div>
            <AuthLinks/>
        </header>
    )
}

function RouteLink({route, label}: { route: string, label: string }) {
    return (
        <Link href={route} className={"text-white px-3 py-1 hover:underline hover:text-gray-200"} passHref>
            {label}
        </Link>
    )
}

function AuthLinks() {
    return (
        <div className={"flex w-1/3 items-center justify-end"}>
            <Link href={'/login'} className={"text-white px-3 py-1 hover:underline"} passHref>
                Login
            </Link>
            <Link href={'/signup'} className={"text-white px-3 py-1 border border-white rounded hover:underline"}
                  passHref>
                Sign Up
            </Link>
        </div>
    )
}