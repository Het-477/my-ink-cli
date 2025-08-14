import React from 'react';
import { Text } from 'ink';
import { render, Box } from 'ink';


export default function App({ name = 'Stranger' }) {
	return (<>
		<Text>
			Hello, <Text color="white" backgroundColor={"red"}>{name}</Text>
		</Text>
		<Text backgroundColor="green" color="white">Green</Text>
		<Text backgroundColor="#005cc5" color="white">Blue</Text>
		<Text backgroundColor="rgb(232, 131, 136)" color="white">Red</Text>

		<Text color="red" dimColor>
			Dimmed Red
		</Text>

		<Box borderStyle={"round"}
			margin={3} padding={0}
			borderColor="cyanBright"
			borderRightColor="red"
			borderLeftColor={"red"}>
			<Text>This is a box with margin with a little bit of padding</Text>
		</Box>

	</>);
}
