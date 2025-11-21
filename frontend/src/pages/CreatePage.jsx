import React from 'react'
import { Container, VStack, Box, Heading, Button, Input } from '@chakra-ui/react';
import { useState } from 'react';
import { useColorModeValue } from '../components/ui/color-mode';
import { useProductStore } from '../store/product';
import { Toaster, toaster } from "../components/ui/toaster";


const CreatePage = () => {
    const [newProduct, setNewProduct] = useState({
        name: '',
        price: '',
        image: ''
    });

    const { createProduct } = useProductStore();

    const handleProduct = async () => {
        const { success, message } = await createProduct(newProduct)

        if (success) {
            toaster.create({
                title: message,
                type: "success",
                closable: true
            })
        } else {
            toaster.create({
                title: message,
                type: "error",
                closable: true

            })
        }
        setNewProduct({
            name: '',
            price: '',
            image: ''
        });

    }


    return <Container maxW={"container.sm"}>
        <VStack
            spacing={8}
        >
            <Heading as={"h1"}
                size={"2xl"}
                textAlign={"center"}
                mb={8}
            >Create New Product</Heading>

            <Box
                w={"full"}
                bg={useColorModeValue("white", "gray.800")}
                p={6}
                rounded={"lg"}
                shadow={"md"}
            >
                <VStack spacing={4}>
                    <Input
                        placeholder="Product Name"
                        name='name'
                        value={newProduct.name}
                        onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                    />
                    <Input
                        placeholder="Product Price"
                        name='price'
                        type='number'
                        value={newProduct.price}
                        onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                    />
                    <Input
                        placeholder="Product Image URL"
                        name='image'
                        value={newProduct.image}
                        onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                    />


                    <Button colorScheme='blue' onClick={handleProduct} w={"full"}>Create Product</Button>
                </VStack>



            </Box>
        </VStack>
    </Container>

}

export default CreatePage