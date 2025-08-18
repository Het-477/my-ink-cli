import React from 'react';
import { Text } from 'ink';

export default function UserDefinedComponent() {
    return <>
        <Text>
            Hello, <Text color={"green"}>This is from another component</Text>
        </Text>
    </>
}