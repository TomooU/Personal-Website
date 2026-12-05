import React from 'react'
import { useState } from 'react';

export function Popup(props) {


    return(props.trigger) ? (
        <div className="Popup">
            <div className="popup-inner">
                <button className="close-btn" onClick={() => props.setTrigger(false)}
                    >close</button>
                    { props.children }
            </div>
        </div>
    ) : "";
}
