import React from "react"

const Greating = ({name}) => {
	const greate = () => {
		`Hello, ${name}! welcome to jsx class`
	}
	return (
		<div className="text-xl text-purple-600 font-medium">
			{greate()}
		</div>
	)
}

export default Greating;
