import { Route, Routes } from "react-router-dom";
import Header from "./components/shared/header";
import Footer from "./components/shared/footer";
function App() {
  return (
    <>
      <div className="flex flex-col min-h-screen">
        <main className="flex-grow">
          <Header />
          <Routes>
            <Route path="/" element={<h1>Home</h1>} />
            <Route path="/profile/:id" element={<h1>Profile</h1>} />
            <Route path="*" element={<h1>Not Found</h1>} />
          </Routes>
          <Footer />
        </main>
      </div>
    </>
  );
}

export default App;
