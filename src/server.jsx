import React from "react";
import {renderToString} from "react-dom/server";
import {App} from "./app.jsx";
export const render=page=>renderToString(<App page={page}/>);
export {FAQ} from "./app.jsx";
