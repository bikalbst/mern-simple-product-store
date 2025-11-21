import React from 'react'
import { Container, Flex, HStack, Text, Button } from '@chakra-ui/react';
import { CiSquarePlus } from "react-icons/ci";
import { Link } from 'react-router-dom';
import { useColorMode, useColorModeValue } from "./ui/color-mode.jsx";
import { LuSun } from 'react-icons/lu';
import { IoMoon } from "react-icons/io5";



const NavBar = () => {
    const { colorMode, toggleColorMode } = useColorMode();
    return (
        <Container maxW={"1140px"} px={4}>
            <Flex
                h={16}
                alignItems={"center"}
                justifyContent={"space-between"}
                flexDir={{
                    base: "column",
                    sm: "row",
                }}
            >
                <Link to="/" style={{ textDecoration: 'none' }}>
                    <Text
                        fontSize={{ base: "2xl", sm: "28" }}
                        fontWeight={"bold"}
                        textTransform={"uppercase"}
                        textAlign={"center"}
                        css={{
                            background: "linear-gradient(to right, #06b6d4, #3b82f6)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text"
                        }}
                    >
                        Product Store🫙
                    </Text>
                </Link>
                <HStack gap={2} alignItems={"center"}>
                    <Link to={"/create"}>
                        <Button>
                            <CiSquarePlus fontSize={20} />
                        </Button>
                    </Link>
                    <Button onClick={toggleColorMode}>
                        {colorMode === "light" ? <IoMoon /> : <LuSun size="20" />}
                    </Button>
                </HStack>
            </Flex>
        </Container>
    )
}

export default NavBar