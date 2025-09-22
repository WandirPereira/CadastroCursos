import React from 'react';
import AddressForm from '../components/AddressForm';

const AddressPage = () => {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Register Address</h1>
      <AddressForm />
    </div>
  );
};

export default AddressPage;