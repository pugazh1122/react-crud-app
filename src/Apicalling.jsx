import React, { useState,useEffect} from "react";

const Apicalling = ({setTitle,setDescription}) => {
  const [apicalling, setapicalling] = useState({});

  useEffect(() => {
    fetch("https://dummyjson.com/products/1")
      .then((response) => response.json())
      .then((data) => {
        setTitle(data.title);
        setDescription(data.description);
      });
  }, []);
  return <div>
     
     <div>
        <h1>{apicalling.title}</h1>
        <p>{apicalling.description}</p>
     </div>
  </div>;
};

export default Apicalling;
