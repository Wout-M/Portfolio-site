import { useEffect, useState } from "react";
import { Flex, Heading, Link, Text } from "@radix-ui/themes";
import {  animateScroll as scroll } from 'react-scroll';

import { links } from "../data/data";

import "./SideBar.css";


export default function SideBar() {
    const [sections, setSections] = useState([""]);
    const [active, setActive] = useState("");

    const Scroll = (id : string) => {
        const element = document.getElementById(id);
        if (!element) return;
        scroll.scrollTo(element.offsetTop, { duration: 500, smooth: true });
        setActive(id);
    };

    useEffect(() => {
        const handleScroll = () => {
            const sects = Array.from(document.getElementsByClassName("Section"))
                .map(section => section.id);

            const section = sects
                .map(id => document.getElementById(id))
                .filter((el): el is HTMLElement => !!el)
                .reverse()
                .find(el => window.scrollY > el.offsetTop - 200);

            setSections(sects);
            setActive(section ? section.id : "About");
        };

        window.addEventListener("scroll", handleScroll);
        requestAnimationFrame(handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <Flex direction="column" justify="between" align={{ initial: "center", md: "start" }} py="6" height="100%">
            <Flex direction="column" align={{ initial: "center", md: "start" }} justify="center" >
                <Heading size={{ initial: "8", xs: "9" }}>Wout Mergaerts</Heading>
                <Text mt="3" size={{ initial: "4", xs: "5" }}>.NET Developer, Web Developer & Tinkerer</Text>
                <Flex direction="column" gap="5" flexShrink="1" py="3" mt={{ initial: "0", md: "7" }} ml={{ initial: "0", md: "3" }}>
                    {sections.map(section => (
                        <Text size={{ initial: "4", xs: "5" }}
                            className={active === section ? "active link" : "link"}
                            color={active === section ? "violet" : "gray"}
                            key={section} asChild>
                            <Link onClick={() => Scroll(section)}>{section}</Link>
                        </Text>
                    ))}
                </Flex>
            </Flex>
            <Flex mt="3" gap="4" wrap="wrap" align="center" >
                {links.map(link => (
                    <Link href={link.url} size="7" target="_blank" key={link.url}>
                        {link.icon}
                    </Link>
                ))}
            </Flex>
        </Flex>
    );
};