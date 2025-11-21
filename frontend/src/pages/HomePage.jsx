import React, { useEffect } from "react";
import { Container, VStack, Text, SimpleGrid } from "@chakra-ui/react";
import { Link } from "react-router-dom";
import { useProductStore } from "../store/product";
import ProductCard from "../components/ProductCard";

const HomePage = () => {
  const { fetchProducts, products } = useProductStore();

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);
  console.log("products", products)

  return (
    <Container maxW="container.xl" py={12}>
      <VStack spacing={8}>
        <Text
          fontSize={{ base: "2xl", md: "2xl" }} // Using t-shirt sizing ensures it scales
          fontWeight={"bold"}
          bgClip={"text"}
          color="transparent" // Explicitly transparent helps the gradient pop
          textAlign={"center"}
          css={{ background: "linear-gradient(to right, #06b6d4, #3b82f6)" }}
        >
          Current Products 🏪
        </Text>

        <SimpleGrid
          columns={{ base: 1, sm: 2, md: 3, lg: 3 }}
          gap={10}
          padding={5}
          w={"full"}
        >
          {products.map((product) => (
            // Add this check: 'product &&' to ensure the item is not null
            product && <ProductCard key={product._id} product={product} />
          ))}
        </SimpleGrid>

        {products.length === 0 && (
          <Text fontSize="xl" textAlign={"center"} fontWeight="bold" color="gray.500">
            No products found 😔 {""}
            <Link to="/create">
              <Text as="span" color="blue.500" textDecoration="underline" cursor="pointer">
                Create a new product
              </Text>
            </Link>
          </Text>
        )}
      </VStack>
    </Container>
  );
};

export default HomePage;