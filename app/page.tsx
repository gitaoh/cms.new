import Navigation from "@/components/Navigation";

export default function Home() {
    return (
        <div className={"w-full h-screen bg-blue-600"}>
            {/*class="text-center "*/}
            <div
                className={"container w-10/12 mx-auto"}>
                <Navigation/>
            </div>
        </div>
    );
}
