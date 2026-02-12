import axios from "axios";
import React, { useEffect, useState } from "react";
import Card from "./Card";
import Search from "./Search";
import styled, { createGlobalStyle } from "styled-components";
import { motion, AnimatePresence } from "framer-motion";

const App = () => {
  const [data, setData] = useState([]);
  const [err, setErr] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchData = (countryName = "Uzbekistan") => {
    setLoading(true);
    setErr(null);

    // Realistik kutish jarayoni
    setTimeout(() => {
      axios
        .get(`https://restcountries.com/v3.1/name/${countryName}`)
        .then((result) => {
          setErr(true);
          setData(result.data);
        })
        .catch(() => {
          setErr(false);
          setData([]);
        })
        .finally(() => {
          setLoading(false);
        });
    }, 1500);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <GlobalStyle />
      <Container
        as={motion.div}
        animate={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(${data[0]?.flags?.svg})`,
        }}
        transition={{ duration: 0.8 }}
      >
        <ContentWrapper
          as={motion.div}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Search setData={setData} setErr={setErr} setLoading={setLoading} />

          <AnimatePresence mode="wait">
            {loading ? (
              <LoadingContainer
                as={motion.div}
                key="loader"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <Spinner
                  animate={{
                    rotate: 360,
                    scale: [1, 1.2, 1],
                    borderRadius: ["50%", "40%", "50%"],
                  }}
                  transition={{
                    rotate: { repeat: Infinity, duration: 1, ease: "linear" },
                    scale: { repeat: Infinity, duration: 1.5 },
                    borderRadius: { repeat: Infinity, duration: 1.5 },
                  }}
                />
                <motion.h1
                  animate={{ opacity: [0.4, 1, 0.4], y: [0, -5, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  Loading...
                </motion.h1>
                <p>Iltimos, biroz kuting...</p>
              </LoadingContainer>
            ) : err === false ? (
              <ErrorBox
                as={motion.div}
                key="error"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
              >
                <h1>Xatolik yuz berdi!</h1>
                <p>Ma'lumot topilmadi yoki tarmoq xatosi.</p>
                <button onClick={() => fetchData()}>Qaytadan urinish</button>
              </ErrorBox>
            ) : (
              <CardsGrid>
                {data.map((item, index) => (
                  <motion.div
                    key={item.cca3 || index}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      delay: index * 0.08,
                      duration: 0.5,
                      type: "spring",
                      stiffness: 100,
                    }}
                    whileHover={{
                      y: -15,
                      scale: 1.05,
                      transition: { duration: 0.2 },
                    }}
                  >
                    <Card country={item} />
                  </motion.div>
                ))}
              </CardsGrid>
            )}
          </AnimatePresence>
        </ContentWrapper>
      </Container>
    </>
  );
};

// --- STYLED COMPONENTS ---

const GlobalStyle = createGlobalStyle`
  * { 
    margin: 0; 
    padding: 0; 
    box-sizing: border-box; 
  }
  
  body { 
    font-family: 'Poppins', sans-serif; 
    background: #111; 
    color: #fff;
    /* X-scrollni butunlay o'chirish */
    overflow-x: hidden; 
    width: 100%;
  }
`;

const Container = styled.div`
  width: 100%;
  min-height: 100vh;
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  display: flex;
  justify-content: center;
  padding: 40px 20px;
  /* Animatsiyalar chetga chiqib ketmasligi uchun */
  overflow: hidden;
`;

const ContentWrapper = styled.div`
  width: 100%;
  max-width: 1200px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 40px;
`;

const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 100px;
  h1 {
    font-size: 2rem;
    margin-top: 15px;
    letter-spacing: 2px;
  }
`;

const Spinner = styled(motion.div)`
  width: 60px;
  height: 60px;
  border: 5px solid rgba(255, 255, 255, 0.1);
  border-top: 5px solid blueviolet;
  border-radius: 50%;
  box-shadow: 0 0 15px blueviolet;
`;

const ErrorBox = styled.div`
  text-align: center;
  background: rgba(255, 255, 255, 0.05);
  padding: 40px;
  border-radius: 20px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);

  button {
    margin-top: 20px;
    padding: 12px 30px;
    background: blueviolet;
    border: none;
    color: white;
    border-radius: 30px;
    font-weight: bold;
    cursor: pointer;
    transition: 0.3s;
    &:hover {
      transform: scale(1.1);
      box-shadow: 0 5px 15px blueviolet;
    }
  }
`;

const CardsGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 30px;
  width: 100%;
  padding-bottom: 50px;
`;

export default App;
