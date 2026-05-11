import { Box, Flex } from '@radix-ui/themes';

import './App.css';
import SideBar from './views/SideBar';
import Content from './views/Content';

export default function App() {
    return (
        <Flex width="100vw" justify="center" direction="row">
            <Flex maxWidth="1280px" direction={{ initial: "column", md: "row" }} gap="3" justify="between" px="5">
                <Box position={{ initial: "static", md: "sticky" }} top={{ initial: "auto", md: "0" }} style={{ maxHeight: "100vh" }} pt="9" pb={{ initial: "0", md: "9" }}>
                    <SideBar />
                </Box>
                <Box width={{ initial: "100%", md: "50%" }} pt={{ initial: "0", md: "9" }} pb="9">
                    <Content />
                </Box>
            </Flex>
        </Flex>
       
    );
};