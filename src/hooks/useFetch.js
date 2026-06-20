import { useState, useEffect } from 'react';

const useFetch = () => {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const getData = async () => {
    try {
      setLoading(true);
      const result = await fetch('https://jsonplaceholder.taypicode.com/users');
      const response = await result.json();
      setData(response);
      setLoading(false);
    } catch (error) {
      console.log('hh', error.message);
      setError(error.message);
      setLoading(false);
    }
  };
  useEffect(() => {
    getData();
  }, []);

  return { data, loading, error };
};

export default useFetch;
