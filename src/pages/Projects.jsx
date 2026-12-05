
import { Popup } from "../components/Popup";
import { useState } from "react";
export function Projects() {
    const [buttonPopup, setButtonPopup] = useState(false);
    return (
        <div className="ProjectPage">
            <main>
            <h1>This is the project page</h1>
            <button onClick={() => setButtonPopup(true)}>Open Popup</button>
            </main>

        <Popup trigger={buttonPopup} setTrigger={setButtonPopup}>
            <h3>my popup</h3>
            <p> This is my button triggered popup</p>
        </Popup>
        </div>
    );
    
}
