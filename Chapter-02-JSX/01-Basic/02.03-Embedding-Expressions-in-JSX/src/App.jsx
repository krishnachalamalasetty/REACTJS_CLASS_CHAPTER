//02.03. EMBEDDING EXPRESSIONS IN JSX ✨
//=======================================

import React from "react"
import Greetings from "./components/Greeting.jsx";



const App = () => {
const user = "saanvi"
const year = new Date().getFullYear();
const luckyNumber = Math.floor(Math.random() * 100);

return(
	<div className="min-h-screen flex flex-col justify-center items-center bg-gray-100 ">
		<h1 className="text-3xl font-bold mb-4">JSX Expressions Example</h1>
		<Greetings name={user}/>
		<p className="text-lg text-gray-700 mt-2">
			current year: {year}
		</p>
		<p className="text-lg text-gray-700 mt-2">
			your lucky number: {luckyNumber}
		</p>
	
	
	</div>
)
}


export default App;
