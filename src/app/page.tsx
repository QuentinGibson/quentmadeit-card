import Link from "next/link";
import {Button} from "@/components/ui/button";

export default function HomePage() {
    return (
        <div className={"flex justify-center items-center"}>
            <Button variant={"default"} asChild>
                <Link href="/product">
                    Go to product page.
                </Link>
            </Button>
        </div>
    );
}
