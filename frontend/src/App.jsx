import { Route, Routes } from "react-router-dom";
import { Box } from "@chakra-ui/react";
import NavBar from "./components/Navbar.jsx";
import HomePage from "./pages/HomePage.jsx";
import CreatePage from "./pages/CreatePage.jsx";
import { Toaster } from "./components/ui/toaster.jsx";
import { useColorModeValue } from "./components/ui/color-mode.jsx"; // Your custom hook

function App() {
  // Using gray.100 (Light) and gray.900 (Dark) as requested
  const bgColor = useColorModeValue("gray.200", "gray.800");

  return (
    <Box minHeight="100vh" bg={bgColor}>
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/create" element={<CreatePage />} />
      </Routes>
      <Toaster />
    </Box>
  );
}

export default App;