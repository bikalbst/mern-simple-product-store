import { Box, Heading, HStack, IconButton, Image, Text, ClientOnly, Skeleton, VStack, Input, Button, CloseButton, Dialog, Portal } from '@chakra-ui/react'
import { MdModeEdit, MdDeleteForever } from "react-icons/md";
import { useColorModeValue } from "./ui/color-mode.jsx";
import { useProductStore } from '../store/product.js';
import { toaster } from "../components/ui/toaster.jsx";
import { useState } from 'react';

const ProductCard = ({ product }) => {
  const textColor = useColorModeValue('gray.600', 'gray.200');
  const bg = useColorModeValue("gray.50", "gray.700");
  const buttonBg = useColorModeValue("gray.200", "gray.600");

  const [updatedProduct, setUpdatedProduct] = useState(product);

  // State for Edit Modal
  const [isOpen, setIsOpen] = useState(false);
  // State for Delete Modal
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const { deleteProduct, updateProduct } = useProductStore();

  const handleDeleteProduct = async () => {
    const { success, message } = await deleteProduct(product._id);

    // Close the delete modal
    setIsDeleteOpen(false);

    if (success) {
      toaster.create({ title: "Success", description: message, type: "success", closable: true });
    } else {
      toaster.create({ title: "Error", description: message, type: "error", closable: true });
    }
  }

  const handleUpdateProduct = async (pid, updatedProduct) => {
    const res = await updateProduct(pid, updatedProduct);
    setIsOpen(false);

    if (res?.success === false) {
      toaster.create({ title: "Error", description: "Update failed", type: "error" });
    } else {
      toaster.create({ title: "Success", description: "Product updated", type: "success" });
    }
  }

  return (
    <Box
      shadow={'lg'}
      bg={bg}
      padding={1}
      rounded={'lg'}
      overflow={"hidden"}
      transition='all 0.3s ease'
      _hover={{ transform: "translateY(-5px)", shadow: "xl" }}
    >
      <Image src={product.image} alt={product.name} h={48} w="full" objectFit="cover" />
      <Box p={4}>
        <Heading as="h3" size={"md"} color={textColor}>{product.name}</Heading>
        <Text fontWeight='bold' fontSize='xl' color={textColor} mb={4}>${product.price}</Text>

        <HStack gap={2}>
          {/* ================= EDIT DIALOG ================= */}
          <Dialog.Root open={isOpen} onOpenChange={(e) => setIsOpen(e.open)}>
            <Dialog.Trigger asChild>
              <IconButton
                variant="subtle"
                size="sm"
                bg={buttonBg}
                color='blue.400'
                _hover={{ bg: 'blue.200', color: 'blue.800' }}
                onClick={() => setIsOpen(true)}
              >
                <MdModeEdit />
              </IconButton>
            </Dialog.Trigger>
            <Portal>
              <Dialog.Backdrop />
              <Dialog.Positioner>
                <Dialog.Content>
                  <Dialog.Header>
                    <Dialog.Title>Edit Product</Dialog.Title>
                  </Dialog.Header>
                  <Dialog.Body>
                    <VStack spacing={4}>
                      <Input
                        placeholder="Product Name"
                        value={updatedProduct.name}
                        onChange={(e) => setUpdatedProduct({ ...updatedProduct, name: e.target.value })}
                      />
                      <Input
                        placeholder="Product Price"
                        type="number"
                        value={updatedProduct.price}
                        onChange={(e) => setUpdatedProduct({ ...updatedProduct, price: e.target.value })}
                      />
                      <Input
                        placeholder="Product Image URL"
                        value={updatedProduct.image}
                        onChange={(e) => setUpdatedProduct({ ...updatedProduct, image: e.target.value })}
                      />
                    </VStack>
                  </Dialog.Body>
                  <Dialog.Footer>
                    <Dialog.ActionTrigger asChild>
                      <Button variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
                    </Dialog.ActionTrigger>
                    <Button onClick={() => handleUpdateProduct(product._id, updatedProduct)}>Save Changes</Button>
                  </Dialog.Footer>
                  <Dialog.CloseTrigger asChild>
                    <CloseButton size='sm' onClick={() => setIsOpen(false)} />
                  </Dialog.CloseTrigger>
                </Dialog.Content>
              </Dialog.Positioner>
            </Portal>
          </Dialog.Root>

          {/* ================= DELETE DIALOG ================= */}
          <Dialog.Root open={isDeleteOpen} onOpenChange={(e) => setIsDeleteOpen(e.open)}>
            <Dialog.Trigger asChild>
              <IconButton
                variant="subtle"
                size="sm"
                bg={buttonBg}
                color='red.400'
                _hover={{ bg: 'red.200', color: 'red.800' }}
                onClick={() => setIsDeleteOpen(true)}
              >
                <MdDeleteForever />
              </IconButton>
            </Dialog.Trigger>
            <Portal>
              <Dialog.Backdrop />
              <Dialog.Positioner>
                <Dialog.Content>
                  <Dialog.Header>
                    <Dialog.Title>Delete Product</Dialog.Title>
                  </Dialog.Header>
                  <Dialog.Body>
                    <Text>
                      Are you sure you want to delete <strong>{product.name}</strong>?
                      This action cannot be undone.
                    </Text>
                  </Dialog.Body>
                  <Dialog.Footer>
                    <Dialog.ActionTrigger asChild>
                      <Button variant="outline" onClick={() => setIsDeleteOpen(false)}>Cancel</Button>
                    </Dialog.ActionTrigger>
                    <Button colorPalette="red" onClick={handleDeleteProduct}>
                      Delete
                    </Button>
                  </Dialog.Footer>
                  <Dialog.CloseTrigger asChild>
                    <CloseButton size='sm' onClick={() => setIsDeleteOpen(false)} />
                  </Dialog.CloseTrigger>
                </Dialog.Content>
              </Dialog.Positioner>
            </Portal>
          </Dialog.Root>

        </HStack>
      </Box>
    </Box>
  )
}

export default ProductCard