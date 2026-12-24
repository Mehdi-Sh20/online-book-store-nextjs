
"use client";
import { useEffect, useState } from "react";
import BooksEvent from "./BooksEvent";
import axios from "axios";

interface IEvent {
  id: string;
  title: string;
  imageUrl: string;
}

export default function Events() {

    const [events, setEvents] = useState<IEvent[]>([]);

    useEffect(() => {
        axios
            .get("http://localhost:3001/BooksEvent")
            .then((response) => (
                setEvents(response.data)))
            .catch((error) => console.log("Error data fetching!: ", error)); 
        }, []);


    const handleClick = (title: string) => {
        const slug = title.toLowerCase().replace(/\s+/g, "-");
        window.history.pushState(null, "", `/${slug}`);
    };


    return (   
            
        <div className="w-full px-2 sm:px-4 md:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {events.map((event) => (
                    <div key={event.id} onClick={() => handleClick(event.title)} className="cursor-pointer transition-transform duration-300 md:hover:scale-[1.05] ease-in-out">
                        <BooksEvent {...event} />
                    </div>
                    )
                )}

            </div>
        </div>

    );
}
