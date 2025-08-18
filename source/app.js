import React from 'react';
import { Text } from 'ink';
import { render, Box } from 'ink';
import UserDefinedComponent from './components/userDefComponent.js';
import Counter from './components/Counter.js'

export default function App({ name = 'Stranger' }) {
	return (<>
		<Text>
			Hello, <Text color="white">{name}</Text>
		</Text>
		<UserDefinedComponent />
		<Counter />
	</>);
}
