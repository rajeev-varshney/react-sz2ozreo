import React from 'react';
import useFetch from './hooks/useFetch.js';

const User = () => {
  const { data, error, loading } = useFetch();
  if (loading) {
    return <h1>Loading ... </h1>;
  }
  if (error) {
    return <h1>Error : {JSON.stringify(error)}</h1>;
  }

  return (
    <>
      <ul>
        {data.map((user) => {
          return <li key={user.id}>{user.name}</li>;
        })}
      </ul>
    </>
  );
};

export default User;
