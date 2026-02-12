import React, { useState } from "react";
import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import styled from "styled-components";
import { motion } from "framer-motion";

const Search = ({ setData, setErr, setLoading }) => {
  const [value, setValue] = useState("");

  const handleChange = (e) => {
    setValue(e.target.value);
  };

  const handleSearch = (e) => {
    if (e) e.preventDefault();
    if (!value.trim()) return;

    // 1. Kutishni boshlash
    setLoading(true);

    // 2. Sun'iy kechikish (1.5 soniya)
    setTimeout(() => {
      axios
        .get(`https://restcountries.com/v3.1/name/${value}`)
        .then((result) => {
          setData(result.data);
          setErr(true);
        })
        .catch((err) => {
          setErr(false);
          setData([]);
        })
        .finally(() => {
          setLoading(false);
        });
    }, 1500);
  };

  return (
    <Container>
      <form className="search__cont" onSubmit={handleSearch}>
        {/* Wrap-ga kirish animatsiyasi qo'shildi */}
        <motion.div 
          className="wrap"
          whileHover={{ boxShadow: "0px 0px 15px rgba(138, 43, 226, 0.5)" }}
        >
          <input
            className="search__input"
            type="text"
            name="search"
            id="search"
            placeholder="Davlat nomini yozing..."
            value={value}
            onChange={handleChange}
          />
          <button 
            as={motion.button} 
            whileTap={{ scale: 0.9 }} 
            className="search__btn" 
            type="submit"
          >
            <FontAwesomeIcon icon={faSearch} color="white" />
          </button>
        </motion.div>
      </form>
    </Container>
  );
};

// --- STYLED COMPONENTS ---

const Container = styled.div`
  .wrap {
    background-color: #fff;
    padding: 5px 5px 5px 20px;
    border-radius: 40px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    max-width: 400px;
    transition: 0.3s;
  }

  .search__input {
    flex: 1;
    padding: 10px 0;
    border: none;
    background: none;
    font-size: 1rem;
    color: #333;
    &:focus {
      outline: none;
    }
  }

  .search__btn {
    border: none;
    font-size: 1.15rem;
    background-color: blueviolet;
    width: 45px;
    height: 45px;
    border-radius: 50%;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: 0.3s;

    &:hover {
      background-color: #7022c4;
    }
  }
`;

export default Search;